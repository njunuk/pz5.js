//zav1
class Button{
        constructor(width, text, height) {
        this.width = width;
        this.text = text;
        this.height = height;
    }
    showBtn(){
        document.write(`<button style="width: ${width}px; height: ${height}px;">${text}</button>`);
    }
}
class BootstrapButton extends Button{
    constructor(width, text, height, color) {
        this.width = width;
        this.text = text;
        this.height = height;
        this.color = color;
    }
    showBtn(){
        document.write(`<button style="width: ${width}px; height: ${height}px; color: ${color};">${text}</button>`);
    }
}

//zav2
class Shape{
    name = "Shape";
    get(){
        return this.name;
    }
    info(){
        return "noting";
    }
    area(){
        return 0;
    }
    perimeter(){
        return 0;
    }
}
class Square extends Shape{
    name = "Square";
    constructor(x){
        super();
        this.x = x;
    }
    info(){
        return "Side: "+this.x;
    }
    area(){
        return this.x*this.x;
    }
    perimeter(){
        return this.x*4;
    }
}
class Rectangle extends Shape {
    name = "Rectangle";
    constructor(x,y) {
        super();
        this.x = x;
        this.y = y;
    }
    info() {
        return `x: ${this.x}, y: ${this.y}`;
    }
    area() {
        return this.x*this.y;
    }
    perimeter() {
        return (this.x+this.y)*2;
    }
}

class Triangle extends Shape {
    name = "Triangle";
    constructor(x,y,z) {
        super();
        this.x = x;
        this.y = y;
        this.z = z;
    }
    info() {
        return `Sides: ${this.x}, ${this.y}, ${this.z}`;
    }
    perimeter() {
        return this.x+this.y+this.z;
    }
    area() {
        const p = this.perimeter()/2;
        return Math.sqrt(p*(p-this.x)*(p-this.y)*(p-this.z));
    }
}
//zav3
class ExtendedArray extends Array{
    constructor(...x) {
        super(...x);
    }
    getString(separator){
        let res = "";
        for(let i=0; i<this.length;i++){
            res+=this[i]+separator
        }
        return res;
    }
    getHtml(tagName) {
        let res = "";
        for (let i=0; i<this.length; i++) {
            res+=`<${tagName}>${this[i]}</${tagName}>`;
        }
        if (tagName === "li") {
            res=`<ul>${res}</ul>`;
        }
        return res;
    }
}
const ar = new ExtendedArray("word","words","lorems");
let ar2 = ar.getString("/");
alert(ar2);

let p = ar.getHtml("p");
let li = ar.getHtml("li");

document.write("<p>p<p>" + p);
document.write("<p>li<p>" + li);
