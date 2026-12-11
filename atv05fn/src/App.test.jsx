import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

const norm = (t) => t.replace(/\s/g, ' ')

test('Parte 1: contador incrementa, decrementa e zera', async () => {
  render(<App />)
  const c = screen.getByTestId('contador')
  await userEvent.click(screen.getByRole('button', { name: '+1' }))
  await userEvent.click(screen.getByRole('button', { name: '+1' }))
  expect(c).toHaveTextContent('2')
  await userEvent.click(screen.getByRole('button', { name: '−1' }))
  expect(c).toHaveTextContent('1')
  await userEvent.click(screen.getByRole('button', { name: 'Zerar' }))
  expect(c).toHaveTextContent('0')
})

test('Parte 2: adiciona, soma quantidade e calcula o total', async () => {
  render(<App />)
  expect(screen.getByText(/carrinho está vazio/i)).toBeInTheDocument()
  await userEvent.click(screen.getByRole('button', { name: 'Adicionar Mouse sem fio' }))
  await userEvent.click(screen.getByRole('button', { name: 'Adicionar Mouse sem fio' }))
  await userEvent.click(screen.getByRole('button', { name: 'Adicionar Mousepad grande' }))
  expect(screen.getByText(/2 ×/)).toBeInTheDocument()
  // 2 × 89,90 + 39,90 = 219,70
  expect(norm(screen.getByTestId('total').textContent)).toBe('R$ 219,70')
})

test('Parte 2: remover item atualiza total', async () => {
  render(<App />)
  await userEvent.click(screen.getByRole('button', { name: 'Adicionar Teclado mecânico' }))
  await userEvent.click(screen.getByRole('button', { name: 'Remover Teclado mecânico' }))
  expect(screen.getByText(/carrinho está vazio/i)).toBeInTheDocument()
  expect(norm(screen.getByTestId('total').textContent)).toBe('R$ 0,00')
})

describe('feedback visual do botão', () => {
  beforeEach(() => vi.useFakeTimers({ shouldAdvanceTime: true }))
  afterEach(() => vi.useRealTimers())

  test('botão mostra "Adicionado ✓" e volta ao normal', async () => {
    render(<App />)
    const botao = screen.getByRole('button', { name: 'Adicionar Webcam Full HD' })
    await userEvent.click(botao)
    expect(botao).toHaveTextContent('Adicionado ✓')
    act(() => vi.advanceTimersByTime(1300))
    expect(botao).toHaveTextContent('Adicionar')
    expect(botao).not.toHaveTextContent('✓')
  })
})

test('Parte 3: nome vazio mostra borda vermelha e mensagem de erro', async () => {
  render(<App />)
  await userEvent.click(screen.getByRole('button', { name: 'Adicionar Mouse sem fio' }))
  await userEvent.click(screen.getByRole('button', { name: /finalizar compra/i }))
  expect(screen.getByRole('alert')).toHaveTextContent(/preencha o seu nome/i)
  const input = screen.getByLabelText(/nome completo/i)
  expect(input).toHaveClass('border-red-600')
  expect(input).toHaveAttribute('aria-invalid', 'true')
})

test('Parte 3: nome válido finaliza e esvazia o carrinho', async () => {
  render(<App />)
  await userEvent.click(screen.getByRole('button', { name: 'Adicionar Mouse sem fio' }))
  await userEvent.type(screen.getByLabelText(/nome completo/i), 'Ana')
  await userEvent.click(screen.getByRole('button', { name: /finalizar compra/i }))
  expect(screen.getByRole('status')).toHaveTextContent(/obrigado, ana/i)
  expect(screen.getByText(/carrinho está vazio/i)).toBeInTheDocument()
  expect(screen.getByLabelText(/nome completo/i)).not.toHaveClass('border-red-600')
})

test('checkout com carrinho vazio avisa o usuário', async () => {
  render(<App />)
  await userEvent.type(screen.getByLabelText(/nome completo/i), 'Ana')
  await userEvent.click(screen.getByRole('button', { name: /finalizar compra/i }))
  expect(screen.getByRole('alert')).toHaveTextContent(/pelo menos um produto/i)
})
