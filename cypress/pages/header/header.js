import { elements as el } from "./elements";

class Header {
  validaItensCarrinho(quantidade) {
    cy.get(el.cartBadge)
      .should("be.visible")
      .and("have.text", quantidade.toString());
  }

  navegarCarrinho() {
    cy.get(el.cartContainer).click();
  }

  validaCarrinhoSemItem() {
    cy.get(el.cartBadge).should("not.exist");
    //cy.screenshot('produto removido')
  }
}

export default new Header();
