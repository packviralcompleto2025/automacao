const { Client } = require("whatsapp-web.js");
const qrcode = require("qrcode-terminal");

const client = new Client();

client.on("qr", (qr) => {
    qrcode.generate(qr, { small: true });
});

client.on("ready", () => {
    console.log("🤖 Bot do WhatsApp está online!");
});

// Função auxiliar para enviar mensagens em sequência
function sendSequence(chat, messages, delay = 4000) {
    messages.forEach((msg, i) => {
        setTimeout(() => {
            chat.sendMessage(msg);
        }, i * delay);
    });
}

client.on("message", async (msg) => {
    const chat = await msg.getChat();

    // Assim que o cliente mandar QUALQUER mensagem, inicia o fluxo
    sendSequence(chat, [
        // MENSAGEM 1
        "Olá! 👋 Que alegria ter você por aqui! Vi que você se interessou pelo nosso livrinho de colorir cristão *Colorindo com Jesus*. 🎨✝️",
        "A oferta especial de R$10,00 + Bônus ainda está disponível hoje. Já vou lhe passar os detalhes, tá bom?",

        // MENSAGEM 2
        "O *Colorindo com Jesus* é perfeito para os pequenos aprenderem sobre o amor de Deus de uma forma divertida ou até mesmo os adultos relaxarem colorindo. ✨",
        "No total são mais de 150 desenhos lindos para despertar a criatividade e a fé!",
        "✅ Livrinho *Colorindo com Jesus* (PDF em alta qualidade para imprimir quantas vezes quiser)",
        "✅ + BÔNUS EXCLUSIVO: Outro livro de colorir cristão com mais de 100 páginas extras!",
        "✅ + BÔNUS EXCLUSIVO: Atividades Bobbie Goods",
        "",
        "👉 E olha só, já vou liberar seus arquivos para você BAIXAR AGORA:",
        "🔗 https://drive.google.com/drive/folders/1ozWzMazi4wLcq56kRxisGw5oIEtX4oh5?usp=drive_link",
        "Seus Bônus exclusivos aqui ☺️👇",
        "🔗 https://drive.google.com/drive/folders/1GzqHWixd6q709710VnGtht0o6n30U5kM?usp=sharing",
        "",
        "Tudo isso por apenas *R$10,00*! 🤩",

        // MENSAGEM 3 (PIX)
        "Materiais entrgues. Agora vou lhe passar o nosso pix:",
        "1️⃣ Copie nossa chave Pix:\n👉 kidsjesus967@gmail.com",
        "2️⃣ Faça o pagamento de R$10,00.",
        "3️⃣ Me envie o comprovante aqui no WhatsApp para que eu possa confirmar.",
        "",
        "Desde já, agradecemos a sua confiança 🙏",
        "E que Deus abençoe você e sua família! Aproveite os seus Materiais!😊🙏",

    ], 7000); // 6 segundos entre mensagens
});

client.initialize();
