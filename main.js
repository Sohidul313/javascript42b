const child = document.querySelectorAll('.child');
const img = document.querySelector('.imgbox img');

const allChildNodes = Array.from(child);
let arr = new Array(allChildNodes.length).fill(false);

function setImgAdress(imgurl) {
    img.src = imgurl.src;
}

function makePreviousShape(index) {
    console.log("Hovered index:", index);

    // Example: reset border-radius of all except current
    allChildNodes.forEach((item, i) => {
        if (i !== index) {
            item.style.borderRadius = "0px";
            item.children[0].style.borderRadius = "0px";
            arr[i] = false;
        }
    });
}

// Hover effect
allChildNodes.forEach((item, index) => {
    item.addEventListener('mouseenter', (event) => {
        makePreviousShape(index);          // Reset others
        setImgAdress(event.target.children[0]); // Change main image
        item.style.borderRadius = "20px";
        arr[index] = true;

        if (arr[index]) {
            event.target.children[0].style.borderRadius = "50px";
            event.target.style.borderRadius = "50px"; 
        }
    });
});

// Image zoom effect
img.addEventListener('mouseover', () => {
    img.style.transform = "scale(1.5)";
});

img.addEventListener('mouseleave', () => {
    img.style.transform = "scale(1.22)";
});
