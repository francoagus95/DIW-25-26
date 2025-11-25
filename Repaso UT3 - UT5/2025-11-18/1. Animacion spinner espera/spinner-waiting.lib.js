export function openSpinner() {
    const nDialog = document.createElement('dialog');
    nDialog.classList.add('spinner-waiting');
    nDialog.innerHTML = styles;
    
    document.body.appendChild(nDialog);
    document.querySelector('dialog.spinner-waiting').showModal();
}

export function closeSpinner() {
    const nDialog = document.querySelector('dialog.spinner-waiting');
    document.body.removeChild(nDialog);
    nDialog.close();
}

const styles = `
    <style>
        .spinner-waiting {
            position: fixed;
            width: 300px;
            inset: 0;
            margin: auto;
            background-color: transparent;
            overflow: visible;
            border: none;

            &::before, &::after {
                content: '';
                position: absolute;
                width: 50px;
                height: 50px;
                border-radius: 50%;
            }
            &::before {
                background-color: red;
                animation: 
                    move-red 1s ease-in-out infinite alternate both,
                    perspective-red 2s linear infinite normal
                ;
            }
            &::after {
                background-color: blue;
                animation: 
                    move-red 1s ease-in-out infinite alternate-reverse both,
                    perspective-red 2s linear infinite reverse
                ;
            }
        }

        @keyframes move-red {
            from {left: 0%;}
            to {left: 100%;}
        }

        @keyframes perspective-red {
            0% {
                scale: 1;
                z-index: 2;
            }
            25% {
                scale: 2;
                z-index: 2;
            }
            50% {
                scale: 1;
                z-index: 1;
            }
            75% {
                scale: 0.5;
                z-index: 1;
            }
            100% {
                scale: 1;
                z-index: 2;
            }
        }
    </style>
`;