import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { Contact, removeContact, editContact } from '../../store/reducers/contacts'
import { Card, InfoInput, InfoText, ActionsContainer, ActionButton } from './styles'

type Props = {
    contact: Contact
}

const ContactCard = ({ contact }: Props) => {
    const dispatch = useDispatch()
    const [isEditing, setIsEditing] = useState(false)
    const [fullName, setFullName] = useState(contact.fullName)
    const [email, setEmail] = useState(contact.email)
    const [phone, setPhone] = useState(contact.phone)

    const handleSave = () => {
        dispatch(editContact({ id: contact.id, fullName, email, phone }))
        setIsEditing(false)
    }

    const handleCancel = () => {
        setFullName(contact.fullName)
        setEmail(contact.email)
        setPhone(contact.phone)
        setIsEditing(false)
    }

    return (
        <Card>
            {isEditing ? (
                <>
                    <InfoInput
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                    />
                    <InfoInput
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <InfoInput
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                    />
                    <ActionsContainer>
                        <ActionButton variant="save" onClick={handleSave}>
                            Salvar
                        </ActionButton>
                        <ActionButton variant="danger" onClick={handleCancel}>
                            Cancelar
                        </ActionButton>
                    </ActionsContainer>
                </>
            ) : (
                <>
                    <InfoText>
                        <strong>{contact.fullName}</strong>
                    </InfoText>
                    <InfoText>📧 {contact.email}</InfoText>
                    <InfoText>📞 {contact.phone}</InfoText>
                    <ActionsContainer>
                        <ActionButton onClick={() => setIsEditing(true)}>Editar</ActionButton>
                        <ActionButton variant="danger" onClick={() => dispatch(removeContact(contact.id))}>
                            Excluir
                        </ActionButton>
                    </ActionsContainer>
                </>
            )}
        </Card>
    )
}

export default ContactCard