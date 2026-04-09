function saveHistory(module, problem, advice) {
    const history = JSON.parse(localStorage.getItem("history") || "[]");

    history.push({
        module: module,          // Skin / Hair / Doctor
        problem: problem,
        advice: advice,
        time: new Date().toLocaleString(),
        status: "Not Updated"
    });

    localStorage.setItem("history", JSON.stringify(history));
}
