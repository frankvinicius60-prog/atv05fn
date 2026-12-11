// preços em centavos pra evitar erro de arredondamento com números decimais
export const produtos = [
  { id: 1, nome: 'Teclado mecânico', preco: 24990 },
  { id: 2, nome: 'Mouse sem fio', preco: 8990 },
  { id: 3, nome: 'Headset gamer', preco: 15990 },
  { id: 4, nome: 'Webcam Full HD', preco: 12990 },
  { id: 5, nome: 'Mousepad grande', preco: 3990 },
]

export const formatarPreco = (centavos) =>
  (centavos / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
