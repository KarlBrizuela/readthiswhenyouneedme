
const VALID_CODE = process.env.VALID_CODE;

export default function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({
            success: false,
            message: "Method Not Allowed"
        });
    }

    if (!VALID_CODE) {
        return res.status(500).json({
            success: false,
            message: "Server configuration error"
        });
    }

    const { code } = req.body || {};

    if (typeof code !== "string") {
        return res.status(400).json({
            success: false,
            message: "Invalid request"
        });
    }

    const isValid = code === VALID_CODE;

    return res.status(200).json({
        success: isValid
    });
}
