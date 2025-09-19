const root = ReactDOM.createRoot(document.getElementById("root"));
const parent = React.createElement("div",{id:"child"},  
    React.createElement("h1", {id: "heading"}, "Hello from React")
);
root.render(parent);