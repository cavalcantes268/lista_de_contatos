import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export type Contact = {
    id: string
    fullName: string
    email: string
    phone: string
}

type ContactsState = {
    items: Contact[]
}

const initialState: ContactsState = {
    items: [
        {
            id: '1',
            fullName: 'Gian Souza',
            email: 'gian@ebac.com.br',
            phone: '11 99999-9999'
        }
    ]
}

const contactsSlice = createSlice({
    name: 'contacts',
    initialState,
    reducers: {
        addContact: (state, action: PayloadAction<Omit<Contact, 'id'>>) => {
            const newContact = {
                id: new Date().toISOString(),
                ...action.payload
            }
            state.items.push(newContact)
        },
        removeContact: (state, action: PayloadAction<string>) => {
            state.items = state.items.filter((contact) => contact.id !== action.payload)
        },
        editContact: (state, action: PayloadAction<Contact>) => {
            const index = state.items.findIndex((c) => c.id === action.payload.id)
            if (index !== -1) {
                state.items[index] = action.payload
            }
        }
    }
})

export const { addContact, removeContact, editContact } = contactsSlice.actions
export default contactsSlice.reducer