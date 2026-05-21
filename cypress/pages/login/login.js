import { elements as el } from "./elements";

class Login {
  visitarPagina() {
    cy.visit("https://www.saucedemo.com/");
  }

  // 💡 Nova função genérica que recebe o usuário dinamicamente
  realizarLogin(usuario) {
    cy.get(el.username).type(usuario.username);
    cy.get(el.password).type(usuario.password);
    cy.get(el.loginButton).click();
  }

  validarLoginInvalido() {
    cy.get(el.errorMessage).should(
      "contain.text",
      "Username and password do not match any user in this service",
    );
    cy.url().should("eq", "https://www.saucedemo.com/");
  }
}

export default new Login();
