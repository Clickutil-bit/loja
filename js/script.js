const produtos = [
    {
        id: 1,
        nome: "Kit 6 Facas Inox",
        preco: "R$ 37,99",
        descricao: "Conjunto profissional em aço inox com alta durabilidade e corte preciso.",
        imagem: "img/facas.png",
        checkout: "https://app.coinzz.com.br/checkout/1-unidade-xb3qe-0"
    },
    {
        id: 2,
        nome: "Amolador Portátil Elétrico",
        preco: "R$ 56,90",
        descricao: "🔪 Amolador Elétrico Profissional – Corte Perfeito em Segundos",
        imagem: "img/amolador.png",
        checkout: "https://app.coinzz.com.br/checkout/1-unidade-zw6km-0"
    },
    {
        id: 3,
        nome: "Jogo Cozinha Premium Silicone®",
        preco: "R$ 49,90",
        descricao: "Praticidade e Elegância na Sua Cozinha",
        imagem: "img/kitsilicone.png",
        checkout: "https://app.coinzz.com.br/checkout/1-unidade-d9lay-0"
    }
];

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

if (id) {
    const produto = produtos.find(p => p.id == id);

    if (produto) {
        const container = document.getElementById("produto-detalhe");

        container.innerHTML = `
            <img src="${produto.imagem}" alt="${produto.nome}">
            <div class="info">
                <h2>${produto.nome}</h2>
                <p class="preco">${produto.preco}</p>
                <p>${produto.descricao}</p>
                <a href="${produto.checkout}" target="_blank" class="btn comprar">
                    🛒 Comprar Agora
                </a>
            </div>
        `;
    }
}