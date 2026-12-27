const Pizza = (props) => {
    return React.createElement("div", {}, [
        React.createElement("h1", {}, props.name),
        React.createElement("p", {}, props.description),
    ]);
}

const App = () => {
    return React.createElement("div", {}, [
        React.createElement("h1", {}, "Papa Gino's"),
        React.createElement(Pizza, {
            name: "The Pepperoni Pizza",
            description: "Great Pizza"
        }),
        React.createElement(Pizza, {
            name: "The Hawaiian Pizza",
            description: "Pineapple and ham Pizza"
        }),
        React.createElement(Pizza, {
            name: "Chicken Pizza",
            description: "Chicken. In. Pizza"
        }),
        React.createElement(Pizza, {
            name: "Hawaiian Chicken BBQ",
            description: "OK"
        }),
        React.createElement(Pizza, {
            name: "Econo-Pizza",
            description: "Can this be considered Pizza?"
        }),
    ]);
}

const container = document.getElementById("root");
const root = ReactDOM.createRoot(container);
root.render(React.createElement(App));