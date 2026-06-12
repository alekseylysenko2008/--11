class CssClass {
    constructor(className) {
        this.className = className;
        this.styles = {};
    }

    setStyle(property, value) {
        this.styles[property] = value;
    }

    removeStyle(property) {
        delete this.styles[property];
    }

    getCss() {
        let css = `.${this.className}{`;

        for (let prop in this.styles) {
            css += `${prop}:${this.styles[prop]};`;
        }

        css += "}";

        return css;
    }
}

class HtmlElement {
    constructor(tagName, selfClosing = false, text = "") {
        this.tagName = tagName;
        this.selfClosing = selfClosing;
        this.text = text;

        this.attributes = {};
        this.styles = {};
        this.children = [];
    }

    setAttribute(name, value) {
        this.attributes[name] = value;
    }

    setStyle(property, value) {
        this.styles[property] = value;
    }

    addElement(element) {
        this.children.push(element);
    }

    prependElement(element) {
        this.children.unshift(element);
    }

    getHtml() {
        let attrs = "";

        for (let attr in this.attributes) {
            attrs += ` ${attr}="${this.attributes[attr]}"`;
        }

        let styleText = "";

        for (let style in this.styles) {
            styleText += `${style}:${this.styles[style]};`;
        }

        if (styleText !== "") {
            attrs += ` style="${styleText}"`;
        }

        if (this.selfClosing) {
            return `<${this.tagName}${attrs}/>`;
        }

        let html = `<${this.tagName}${attrs}>`;
        html += this.text;

        this.children.forEach(child => {
            html += child.getHtml();
        });

        html += `</${this.tagName}>`;

        return html;
    }
}

class HtmlBlock {
    constructor(rootElement) {
        this.styles = [];
        this.rootElement = rootElement;
    }

    addCssClass(cssClass) {
        this.styles.push(cssClass);
    }

    getCode() {
        let css = "";

        this.styles.forEach(style => {
            css += style.getCss();
        });

        document.getElementById("generatedStyles").innerHTML = css;

        return this.rootElement.getHtml();
    }
}

const modalClass = new CssClass("modal");
modalClass.setStyle("display", "none");
modalClass.setStyle("position", "fixed");
modalClass.setStyle("top", "0");
modalClass.setStyle("left", "0");
modalClass.setStyle("width", "100%");
modalClass.setStyle("height", "100%");
modalClass.setStyle("background", "rgba(0,0,0,0.5)");
modalClass.setStyle("justify-content", "center");
modalClass.setStyle("align-items", "center");

const contentClass = new CssClass("modal-content");
contentClass.setStyle("background", "white");
contentClass.setStyle("padding", "20px");
contentClass.setStyle("border-radius", "10px");
contentClass.setStyle("text-align", "center");
contentClass.setStyle("min-width", "300px");

const btnClass = new CssClass("btn");
btnClass.setStyle("padding", "10px 15px");
btnClass.setStyle("margin", "5px");
btnClass.setStyle("cursor", "pointer");
btnClass.setStyle("border", "none");
btnClass.setStyle("background", "#3498db");
btnClass.setStyle("color", "white");

const container = new HtmlElement("div");

const openBtn = new HtmlElement("button", false, "Відкрити вікно");
openBtn.setAttribute("class", "btn");
openBtn.setAttribute("id", "openModal");

const modal = new HtmlElement("div");
modal.setAttribute("class", "modal");
modal.setAttribute("id", "modal");

const content = new HtmlElement("div");
content.setAttribute("class", "modal-content");

const title = new HtmlElement("h2", false, "Модальне вікно");

const text = new HtmlElement(
    "p",
    false,
    "Це приклад модального вікна, створеного через класи."
);

const themeBtn = new HtmlElement(
    "button",
    false,
    "Змінити тему"
);
themeBtn.setAttribute("class", "btn");
themeBtn.setAttribute("id", "themeBtn");

const closeBtn = new HtmlElement(
    "button",
    false,
    "Закрити"
);
closeBtn.setAttribute("class", "btn");
closeBtn.setAttribute("id", "closeModal");

content.addElement(title);
content.addElement(text);
content.addElement(themeBtn);
content.addElement(closeBtn);

modal.addElement(content);

container.addElement(openBtn);
container.addElement(modal);

const block = new HtmlBlock(container);

block.addCssClass(modalClass);
block.addCssClass(contentClass);
block.addCssClass(btnClass);

document.getElementById("app").innerHTML = block.getCode();

const modalWindow = document.getElementById("modal");

document
    .getElementById("openModal")
    .addEventListener("click", () => {
        modalWindow.style.display = "flex";
    });

document
    .getElementById("closeModal")
    .addEventListener("click", () => {
        modalWindow.style.display = "none";
    });

modalWindow.addEventListener("click", e => {
    if (e.target === modalWindow) {
        modalWindow.style.display = "none";
    }
});

let darkTheme = false;

document
    .getElementById("themeBtn")
    .addEventListener("click", () => {

        const content =
            document.querySelector(".modal-content");

        darkTheme = !darkTheme;

        if (darkTheme) {
            content.style.background = "#222";
            content.style.color = "white";
        } else {
            content.style.background = "white";
            content.style.color = "black";
        }
    });

setTimeout(() => {
    modalWindow.style.display = "flex";
}, 2000);