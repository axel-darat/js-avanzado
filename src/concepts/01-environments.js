
/**
 * 
 * @param {HTMLDivElement} element 
 */
export const environmentsComponent = (element) => {

    console.log(import.meta.env);

    const  html = `
        variables:
    `;
    element.innerHTML = html;
}

// 8:22 VARIABLES DE ENTORNO