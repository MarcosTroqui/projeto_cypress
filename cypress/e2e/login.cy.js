import Login from '../pages/login/login';
import Inventory from "../pages/inventory/inventory";

describe("Login", () => {
  beforeEach(() => {
    // Arrange
    Login.visitarPagina();
  });

  it("Realizar login com sucesso", () => {
    // Act
    cy.fixture("autenticacao").then((dados) => {
      Login.realizarLogin(dados.usuarioValido); // 💡 Passa o usuário válido da fixture
    });

    // Assert
    Inventory.validarAcessoAPagina();
    cy.screenshot("valida-acesso-pagina"); // 👈 Vazio para o Mochawesome mapear perfeitamente
  });

  it("Login Incorreto", () => {
    // Act
    cy.fixture("autenticacao").then((dados) => {
      Login.realizarLogin(dados.usuarioInvalido); // 💡 Passa o usuário inválido da fixture
    });

    // Assert
    Login.validarLoginInvalido(); // 👈 Adicionado os parênteses () que faltavam para rodar a função
    cy.screenshot("login-invalido"); // 👈 Vazio para o Mochawesome mapear perfeitamente
  });
});
