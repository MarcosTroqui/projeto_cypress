import Login from "../pages/login/login";
import Inventory from "../pages/inventory/inventory";
import Header from "../pages/header/header"
import Cart from "../pages/cart/cart"

describe("Carrinho", () => {
  beforeEach(() => {
    // Arrange - Agora tudo acontece na ordem correta
    Login.visitarPagina();
    cy.fixture("autenticacao").then((dados) => {
      Login.realizarLogin(dados.usuarioValido); 
    });
  });

  it("Adicionar produto no carrinho com sucesso", () => {
    // Act
    const qtdItens = 2;
    Inventory.adicionarProduto("Sauce Labs Backpack");
    Inventory.adicionarProduto("Sauce Labs Bike Light");


    // Assert
    Header.validaItensCarrinho(qtdItens);
    Header.navegarCarrinho();

    Cart.validarProdutoCarrinho("Sauce Labs Backpack");
    cy.screenshot(); // 👈 Removido o texto para não quebrar no relatório
  });

  it("remover produto do carrinho com sucesso", () => {
    // Act (O login já aconteceu com sucesso no beforeEach de forma síncrona)
    Inventory.adicionarProduto("Sauce Labs Backpack");
    Inventory.removerProduto("Sauce Labs Backpack");

    // Assert
    Header.validaCarrinhoSemItem();
    cy.screenshot('valida-carrinho-sem-item'); // 👈 Removido o texto para não quebrar no relatório
  });
});
