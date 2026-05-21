import Login from "../pages/login/login";
import Inventory from "../pages/inventory/inventory";
import Header from "../pages/header/header";
import Pedido from "../pages/pedido/pedido";

describe("Pedido", () => {
  beforeEach(() => {
    Login.visitarPagina();
  });

  it("Realizar pedido com sucesso usando dados da fixture", () => {
    // 1️⃣ Primeiro, pegamos os dados de login
    cy.fixture("autenticacao").then((dadosLogin) => {
      Login.realizarLogin(dadosLogin.usuarioValido);

      // 2️⃣ TUDO que depende de estar logado acontece aqui dentro:
      Inventory.adicionarProduto("Sauce Labs Backpack");
      Header.navegarCarrinho();

      // 3️⃣ Agora pegamos os dados do cliente para o checkout
      cy.fixture("usuarios").then((dadosCliente) => {
        Pedido.realizaPedido(dadosCliente.clienteValido);

        // 4️⃣ As validações finais também ficam aqui dentro, garantindo a ordem cronológica
        Pedido.validaPedidoRealizado();
        cy.screenshot();
      });
    });
  });
});
