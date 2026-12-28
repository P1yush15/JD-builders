// PROPERTY SEARCH

function searchProperties() {

    const location = document.getElementById("location")
        .value.toLowerCase().trim();

    const type = document.getElementById("propertyType").value;

    const budget = document.getElementById("budget").value;

    const properties = document.querySelectorAll(".property-card");

    let found = 0;

    properties.forEach(property => {

        const propertyLocation =
            property.dataset.location.toLowerCase();

        const propertyType = property.dataset.type;

        const propertyPrice = Number(property.dataset.price);

        const locationMatch =
            !location || propertyLocation.includes(location);

        const typeMatch =
            type === "all" || propertyType === type;

        const budgetMatch =
            budget === "all" || propertyPrice <= Number(budget);

        if (locationMatch && typeMatch && budgetMatch) {
            property.style.display = "block";
            found++;
        } else {
            property.style.display = "none";
        }

    });

    document.getElementById("noResults").hidden = found !== 0;

    document.getElementById("properties").scrollIntoView({
        behavior: "smooth"
    });

}


// PROPERTY BOOKING

function bookProperty(propertyName) {

    document.getElementById("selectedProperty").value = propertyName;

    document.getElementById("booking").scrollIntoView({
        behavior: "smooth"
    });

}


// BUILDER SELECTION

function selectBuilder(builderName) {

    document.getElementById("selectedBuilder").value = builderName;

    document.getElementById("booking").scrollIntoView({
        behavior: "smooth"
    });

}


// BOOKING FORM

document.getElementById("bookingForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;

    const property = document.getElementById("selectedProperty").value;

    const date = document.getElementById("visitDate").value;

    alert(
        "Thank you " + name + "!\n\n" +
        "Your visit request for " + property +
        " has been received for " + date + "."
    );

    this.reset();

});


// PREVENT PAST BOOKING DATES

const dateInput = document.getElementById("visitDate");

const today = new Date();

const localToday = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
].join("-");

dateInput.min = localToday;