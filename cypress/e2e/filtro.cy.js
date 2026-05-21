import Login from "../pages/login/login";
import Inventory from "../pages/inventory/inventory";

describe("Filtros de Pesquisa e Ordenação de Produtos", () => {
  beforeEach(() => {
    // Como todos os testes precisam estar logados, o beforeEach resolve isso para nós
    Login.visitarPagina();
    cy.fixture("autenticacao").then((dados) => {
      Login.realizarLogin(dados.usuarioValido);
    });
  });

  it("Deve ordenar os produtos por preço: do Menor para o Maior", () => {
    Inventory.selecionarFiltro("lohi"); // 'lohi' = Low to High
    Inventory.validarOrdenacaoPrecoMenorParaMaior();
    cy.screenshot();
  });

  it("Deve ordenar os produtos por preço: do Maior para o Menor", () => {
    Inventory.selecionarFiltro("hilo"); // 'hilo' = High to Low
    Inventory.validarOrdenacaoPrecoMaiorParaMenor();
    cy.screenshot();
  });

  it("Deve ordenar os produtos por nome: de A a Z", () => {
    Inventory.selecionarFiltro("az"); // 'az' = Name A to Z
    Inventory.validarOrdenacaoNomeAZ();
    cy.screenshot();
  });

  it("Deve ordenar os produtos por nome: de Z a A", () => {
    Inventory.selecionarFiltro("za"); // 'za' = Name Z to A
    Inventory.validarOrdenacaoNomeZA();
    cy.screenshot();
  });
});