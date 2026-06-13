async function showPrice() {

    let crop = document.getElementById("crop").value;

    if (crop === "") {
        alert("Please select a crop");
        return;
    }

    try {

        let response = await fetch("http://127.0.0.1:5000/predict", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                crop: crop
            })
        });

        let data = await response.json();

        let recommendation = "";
        let color = "";

        if (data.predicted_price >= 5000) {
            recommendation = "Sell Now";
            color = "green";
        }
        else if (data.predicted_price >= 3000) {
            recommendation = "Good Market Price";
            color = "blue";
        }
        else {
            recommendation = "Hold Crop";
            color = "orange";
        }

        document.getElementById("result").innerHTML =
            "<b>Crop:</b> " + data.crop +
            "<br><br>" +
            "<b>Predicted Price:</b> ₹" +
            Math.round(data.predicted_price) +
            " per Quintal" +
            "<br><br>" +
            "<b>Recommendation:</b> <span style='color:" + color + "'>" +
            recommendation +
            "</span>";

    } catch (error) {

        document.getElementById("result").innerHTML =
            "<span style='color:red;'>Error connecting to Flask server. Make sure app.py is running.</span>";

        console.error(error);
    }
}