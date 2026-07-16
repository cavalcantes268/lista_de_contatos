import React from 'react'
import { Provider, useSelector } from 'react-redux'
import { store, RootState } from './store'
import { GlobalStyle } from './styles/global'
import ContactForm from './components/ContactForm'
import ContactCard from './components/ContactCard'
import styled from 'styled-components'

const Container = styled('div')`
  max-width: 1024px;
  margin: 0 auto;
`

const Grid = styled('div')`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
`

const Title = styled('h1')`
  text-align: center;
  margin-bottom: 32px;
  color: #2f3640;
`

const MainApp = () => {
    const contacts = useSelector((state: RootState) => state.contacts.items)

    return (
        <Container>
            <Title>📒 Minha Lista de Contatos</Title>
            <ContactForm />
            <Grid>
                {contacts.map((contact) => (
                    <ContactCard key={contact.id} contact={contact} />
                ))}
            </Grid>
        </Container>
    )
}

const App = () => {
    return (
        <Provider store={store}>
            <GlobalStyle />
            <MainApp />
        </Provider>
    )
}

export default App