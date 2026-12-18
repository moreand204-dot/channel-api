// api/link.js — Vercel Serverless Function
// الرد اللي بيرجعه الـ endpoint ده هو اللي lib/run.js (جوه البوت) بيقراه.
// عشان تغيّر اللينك مستقبلاً من غير ما تلمس كود البوت خالص:
// غيّر CHANNEL_URL هنا وبس، واعمل redeploy (أو حطها Environment Variable).

module.exports = (req, res) => {
    // لو عايز حماية بسيطة: حط CHANNEL_API_KEY في Environment Variables
    // بتاعة المشروع على Vercel، وهيتطلب الهيدر ده في كل طلب.
    const REQUIRED_KEY = process.env.CHANNEL_API_KEY || '';
    if (REQUIRED_KEY) {
        const auth = req.headers['authorization'] || '';
        if (auth !== `Bearer ${REQUIRED_KEY}`) {
            res.status(401).json({ error: 'unauthorized' });
            return;
        }
    }

    const url  = process.env.CHANNEL_URL  || 'https://whatsapp.com/channel/0029VbBbvWcJ3jv1T55BmR0f';
    const name = process.env.CHANNEL_NAME || '𖣴ㅤ͙ࣧࣧ 𝙴𝚂𝙲𝙽𝙾𝚁 | 𝙲𝚑𝚊𝚗𝚗𝚎𝚕؏؏ّٛ‹❈›';

    res.setHeader('Cache-Control', 'no-store'); // دايماً يرجع أحدث قيمة
    res.status(200).json({ url, name });
};
