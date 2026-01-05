class Rectangle {
    
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }

    
    getArea() {
        const area = this.width * this.height;
        console.log("Area:", area);
    }

    
    getPerimeter() {
        const perimeter = 2 * (this.width + this.height);
        console.log("Perimeter:", perimeter);
    }
}
