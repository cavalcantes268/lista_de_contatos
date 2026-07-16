    import styled from 'styled-components'

    export const Card = styled('div')`
    background-color: #fff;
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
    display: flex;
    flex-direction: column;
    gap: 12px;
    `

    export const InfoInput = styled('input')`
    padding: 8px;
    border: 1px solid #dcdde1;
    border-radius: 4px;
    font-size: 14px;
    width: 100%;
    `

    export const InfoText = styled('p')`
    font-size: 14px;
    color: #718093;

    strong {
        color: #2f3640;
        font-size: 16px;
        display: block;
        margin-bottom: 4px;
    }
    `

    export const ActionsContainer = styled('div')`
    display: flex;
    gap: 8px;
    margin-top: 8px;
    `

    export const ActionButton = styled('button') <{ variant?: 'danger' | 'save' }>`
    flex: 1;
    padding: 8px;
    border: none;
    border-radius: 4px;
    font-weight: bold;
    font-size: 13px;
    cursor: pointer;
    color: #fff;
    background-color: ${(props) => {
            if (props.variant === 'danger') return '#e84118'
            if (props.variant === 'save') return '#44bd32'
            return '#0097e6'
        }};

    &:hover {
        filter: brightness(0.9);
    }
    `