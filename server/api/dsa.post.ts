import nodemailer from "nodemailer"
import { createError, defineEventHandler, getRequestHeader, readValidatedBody, useRuntimeConfig } from "nuxt/server"

const runtimeConfig = useRuntimeConfig()

const transporter = nodemailer.createTransport({
	host: runtimeConfig.mail.host,
	port: runtimeConfig.mail.port,
	secure: true,
	// Fail fast instead of keeping requests open for minutes when the mail server is slow
	connectionTimeout: 10_000,
	greetingTimeout: 10_000,
	socketTimeout: 10_000,
	auth: {
		user: runtimeConfig.mail.user,
		pass: runtimeConfig.mail.pass,
	},
})

/** Longest accepted text per field, generous for a notice but enough to stop abuse */
const MAX_LENGTH = 10_000
/** Three full fields plus JSON overhead (multi-byte characters included), checked before the body is parsed */
const MAX_BODY_BYTES = 128 * 1024

/** Trimmed text of a field, or undefined if it is not a string or too long */
function text(data: Record<string, unknown>, key: string): string | undefined {
	const value = data[key]
	if (typeof value !== "string" || value.length > MAX_LENGTH)
		return undefined
	return value.trim()
}

export default defineEventHandler(async (event) => {
	const length = Number(getRequestHeader(event, "content-length"))
	if (!Number.isFinite(length) || length > MAX_BODY_BYTES)
		throw createError({ status: 413, statusText: "Payload Too Large" })

	// Art. 16 (2) DSA: the explanation (a) and the location of the content (b) are required. Name and e-mail (c)
	// may be omitted for notices about child sexual abuse, so they are optional.
	const body = await readValidatedBody(event, (data) => {
		if (!data || typeof data !== "object")
			throw createError({ status: 400, statusText: "Bad Request" })
		const record = data as Record<string, unknown>
		const info = text(record, "info")
		const address = text(record, "address")
		const name = record.name === undefined
			? ""
			: text(record, "name")
		if (!info || !address || name === undefined)
			throw createError({ status: 400, statusText: "Bad Request" })
		return { info, address, name }
	})

	try {
		await transporter.sendMail({
			from: runtimeConfig.mail.from,
			to: runtimeConfig.mail.to,
			subject: "Meldung nach Art. 16 DSA",
			text: `Info: ${body.info}\nAddress: ${body.address}\nName: ${body.name || "(nicht angegeben)"}`,
		})
	}
	catch (error) {
		console.error("DSA notice could not be sent:", error instanceof Error
			? error.message
			: error)
		throw createError({ status: 502, statusText: "Bad Gateway" })
	}
})
