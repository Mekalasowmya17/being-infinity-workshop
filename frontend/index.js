<html>
<head>
    <title>Index with JavaScript</title>
</head>
<body>

    <form>
        <label for="name">Enter your name:</label>
        <input type="text" id="name" name="name">

        <button type="button" onclick="valid()">Submit</button>
    </form>

    <p id="result"></p>

    <script>
        function valid() {
            var fr = document.getElementById("name").value;

            if (fr === "") {
                alert("Please enter your name");
            } else {
                document.getElementById("result").textContent =
                    "Hello " + fr;
            }
        }
    </script>

</body>
</html>