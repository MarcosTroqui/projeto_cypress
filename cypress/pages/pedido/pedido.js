import { elements as el } from "./elements";

class Pedido {
  // 💡 Agora a função recebe os dados dinamicamente por parâmetro
  realizaPedido(dadosCliente) {
    cy.get(el.checkOutButton).click();

    // Em vez de texto fixo, usamos as propriedades do JSON da fixture
    cy.get(el.inputFirstName).type(dadosCliente.firstName);
    cy.get(el.inputLastName).type(dadosCliente.lastName);
    cy.get(el.postalCode).type(dadosCliente.postalCode);

    cy.get(el.continueButton).click();
    cy.get(el.finishButton).click();
  }

  validaPedidoRealizado() {
    cy.url().should("eq", "https://www.saucedemo.com/checkout-complete.html");
    cy.get(el.successHeader).should("have.text", "Thank you for your order!");
  }
}

export default new Pedido();
