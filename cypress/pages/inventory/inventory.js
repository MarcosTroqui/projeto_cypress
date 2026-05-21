import { elements as el } from "./elements"; // importando o arquivo elements.js criando um apelido para elements el

class Inventory {
  validarAcessoAPagina() {
    cy.url().should("eq", "https://www.saucedemo.com/inventory.html");
  }

  adicionarProduto(itemName) {
    // Ajustado de el.addToCard para el.addToCart
    cy.get(el.addToCart(itemName)).click();
  }

  removerProduto(itemName) {
    // Ajustado de el.removeFromCard para el.removeFromCart
    cy.get(el.removeFromCart(itemName)).click();
  }

  selecionarFiltro(opcao) {
    cy.get(el.filterDropdown).select(opcao); 
  }

  // 1️⃣ VALIDAÇÃO: Preço Menor para Maior
  validarOrdenacaoPrecoMenorParaMaior() {
    cy.get(el.productPrices).then(($lista) => {
      const precosNaTela = [...$lista].map(item => parseFloat(item.innerText.replace('$', '')));
      const precosOrdenadosEsperados = [...precosNaTela].sort((a, b) => a - b);
      
      expect(precosNaTela).to.deep.equal(precosOrdenadosEsperados);
    });
  }

  // 2️⃣ VALIDAÇÃO: Preço Maior para Menor
  validarOrdenacaoPrecoMaiorParaMenor() {
    cy.get(el.productPrices).then(($lista) => {
      const precosNaTela = [...$lista].map(item => parseFloat(item.innerText.replace('$', '')));
      const esperados = [...precosNaTela].sort((a, b) => b - a);
      
      expect(precosNaTela).to.deep.equal(esperados);
    });
  }

  // 3️⃣ VALIDAÇÃO: Nome de A a Z
  validarOrdenacaoNomeAZ() {
    cy.get(el.productNames).then(($lista) => {
      const nomesNaTela = [...$lista].map(item => item.innerText.trim());
      // 💡 O localeCompare garante ordenação alfabética correta mesmo se houver acentos
      const esperados = [...nomesNaTela].sort((a, b) => a.localeCompare(b));
      
      expect(nomesNaTela).to.deep.equal(esperados);
    });
  }

  // 4️⃣ VALIDAÇÃO: Nome de Z a A
  validarOrdenacaoNomeZA() {
    cy.get(el.productNames).then(($lista) => { //O Cypress vai no site e captura todos os elementos de texto que contêm os nomes dos produtos. Ele joga essa coleção de elementos dentro dessa variável chamada $lista.
      const nomesNaTela = [...$lista].map(item => item.innerText.trim()); //Extrai apenas o texto puro na ordem exata em que eles estão aparecendo no site no momento
      // O b.localeCompare(a) já ordena direto de Z a A sem precisar do .reverse()
      const esperados = [...nomesNaTela].sort((a, b) => b.localeCompare(a)); // [...nomesNaTela] cria uma cópia idêntica da lista original (precisa ser uma cópia, se não o .sort() altera a original sem querer). .sort(...) reorganiza essa cópia.
      //O a.localeCompare(b) serve para comparar duas palavras levando em conta o nosso idioma. Ele sabe, por exemplo, que "Água" (com acento) deve vir perto de "Abajur", e não parar lá no final do alfabeto por causa do acento.
      expect(nomesNaTela).to.deep.equal(esperados);
    });
  }
}

export default new Inventory();