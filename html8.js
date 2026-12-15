<!DOCTYPE html>
<html>
<head>
    <title>Issue Tracker</title>

    <style>
        body {
            font-family: Arial;
            margin: 30px;
        }

        h1 {
            text-align: center;
        }

        table {
            width: 60%;
            border-collapse: collapse;
        }

        th, td {
            padding: 8px;
            text-align: center;
            border: 1px solid black;
        }

        th {
            background-color: lightgray;
        }

        input, select {
            padding: 5px;
        }

        button {
            padding: 6px 12px;
            cursor: pointer;
        }
    </style>
</head>

<body>

    <h1>Issue Tracker</h1>

    <h2>Issue Details</h2>

    <table>
        <tbody>
            <tr>
                <th>ID</th>
                <th>Issue</th>
                <th>Status</th>
            </tr>
        </tbody>
        <tbody id="issueList"></tbody>
    </table>

    <h2>Add Issue</h2>

    <form onsubmit="addIssue(event)">

        Issue:
        <input type="text" id="issue" required>

        <br><br>

        Status:
        <select id="status">
            <option>Open</option>
            <option>Closed</option>
        </select>

        <br><br>

        <button type="submit">Add Issue</button>

    </form>

    <script>
        let issues = [];

        function displayIssues() {
            let output = "";

            issues.forEach(function(item) {
                output += `
                    <tr>
                        <td>${item.id}</td>
                        <td>${item.issue}</td>
                        <td>${item.status}</td>
                    </tr>
                `;
            });

            document.getElementById("issueList").innerHTML = output;
        }

        function addIssue(event) {
            event.preventDefault();

            let issue = document.getElementById("issue").value;
            let status = document.getElementById("status").value;

            issues.push({
                id: issues.length + 1,
                issue: issue,
                status: status
            });

            document.getElementById("issue").value = "";

            displayIssues();
        }
    </script>

</body>
</html>
