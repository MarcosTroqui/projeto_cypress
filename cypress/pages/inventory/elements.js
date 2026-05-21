export const elements = {
  addToCart: (itemName) => `[data-test="add-to-cart-${trasform(itemName)}"]`,
  removeFromCart: (itemName) => `[data-test="remove-${trasform(itemName)}"]`,
  // aqui pegamos o id do elemento concatenando o nome sauce labs backpack tirando os espaços em branco e incluindo - deixando tudo em letra minuscula
  filterDropdown: '[data-test="product-sort-container"]', // O select do filtro
  productPrices: '[data-test="inventory-item-price"]',    // Os preços dos produtos na tela
  productNames: '[data-test="inventory-item-name"]'       // Os nomes dos produtos na tela
};


function trasform(texto) {
  return texto.replaceAll(" ", "-").toLowerCase();
  // essa funcção tira os espaços em branco e coloca - deixando tudo em letra minuscula
}
