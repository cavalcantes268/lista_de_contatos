    import styled from 'styled-components'

    export const Form = styled('form')`
    background-color: #fff;
    padding: 24px;
    border-radius: 8px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
    margin-bottom: 32px;
    display: flex;
    flex-direction: column;
    gap: 16px;
    max-width: 600px;
    margin-left: auto;
    margin-right: auto;
    `

    export const Title = styled('h2')`
    font-size: 20px;
    color: #353b48;
    margin-bottom: 8px;
    `

    export const Input = styled('input')`
    padding: 12px;
    border: 1px solid #dcdde1;
    border-radius: 6px;
    font-size: 14px;
    outline-color: #44bd32;
    `

    export const Button = styled('button')`
    background-color: #44bd32;
    color: #fff;
    border: none;
    padding: 12px;
    border-radius: 6px;
    font-weight: bold;
    font-size: 16px;
    cursor: pointer;
    transition: background 0.2s;

    &:hover {
        background-color: #4cd137;
    }
    `