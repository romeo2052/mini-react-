// mini react

const React = {
    createElement: function (type, props, childern) {
        return {
            type,
            props: {
                ...props,
                childern
            }
        }
    }
}


const ReactDOM = {
    render: function (reactElement, root) {
        const element = document.createElement(reactElement.type);
        const { props } = reactElement
        for (let key in props) {
            if (key === "style") {
                Object.assign(element.style, props.style)
            } else if (key === "childern") {
                element.textContent = props[key];
            } else {
                element[key] = props[key];
            }
        }
        root.append(element);
    }
}



const element1 = React.createElement("h1", { className: "h1", id: "first", style: { color: "green", backgroundColor: "gold", fontSize: "27px" } }, "My name is khan from function universe");

const para = React.createElement("p", { className: "paragraph", id: "firstPara", style: { color: "white", backgroundColor: "gold", fontSize: "30px" } }, "this is paragraph created by only one function")

ReactDOM.render(element1, document.getElementById("root"))
ReactDOM.render(para, document.getElementById("root"))

