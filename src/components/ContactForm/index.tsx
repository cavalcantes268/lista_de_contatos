import React, { useState, FormEvent } from 'react'
import { useDispatch } from 'react-redux'
import { addContact } from '../../store/reducers/contacts'
import { Form, Title, Input, Button } from './styles'

const ContactForm = () => {
    const dispatch = useDispatch()
    const [fullName, setFullName] = useState('')
    const [email, setEmail] = useState('')
    const [phone, setPhone] = useState('')

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault()
        if (!fullName || !email || !phone) return

        dispatch(addContact({ fullName, email, phone }))
        setFullName('')
        setEmail('')
        setPhone('')
    }

    return (
        <Form onSubmit={handleSubmit}>
            <Title>Adicionar Novo Contato</Title>
            <Input
                type="text"
                placeholder="Nome Completo"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
            />
            <Input
                type="email"
                placeholder="E-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
            />
            <Input
                type="tel"
                placeholder="Telefone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
            />
            <Button type="submit">Salvar Contato</Button>
        </Form>
    )
}

export default ContactForm