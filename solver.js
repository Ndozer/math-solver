function triggerUpload() {
    document.getElementById('file-input').click();
}

function showInputSection() {
    const section = document.getElementById('input-section');
    const equation = document.getElementById('equation-text');

    if (section.style.display === 'flex') {
        section.style.display = 'none';
        document.getElementById('result-box').innerHTML = '';
    } else {
        section.style.display = 'flex';
        equation.focus();
    }
}

function solveEquation() {
    const input = document.getElementById('equation-text');
    const resultBox = document.getElementById('result-box');
    const equation = input.value.trim().replace(/(\d+)([a-zA-Z])/g, '$1*$2');

    if (!equation) {
        alert('Please type an equation first!');
        return;
    }

    try {
        let result;
        if (equation.includes('=')) {
            result = `x = ${nerdamer.solve(equation, 'x').toString()}`;
        } else {
            try {
                result = math.evaluate(equation);
            } catch (error) {
                result = nerdamer(equation).evaluate().toString();
            }
        }
        resultBox.innerHTML = `<p>Result: ${result}</p>`;
    } catch (error) {
        console.error(error);
        resultBox.innerHTML = '<p>Error: Nerdamer could not parse expression.</p>';
    }
}

document.getElementById('file-input').addEventListener('change', function (event) {
    const file = event.target.files[0];
    const resultBox = document.getElementById('result-box');
    const equation = document.getElementById('equation-text');
    const section = document.getElementById('input-section');

    if (!file) {
        return;
    }

    resultBox.innerHTML = '<p>Analysing image...</p>';
    section.style.display = 'flex';

    Tesseract.recognize(file, 'eng', {
        logger: (message) => console.log(message),
    })
        .then(({ data: { text } }) => {
            const cleanedText = text.replace(/\s+/g, ' ').trim();
            if (!cleanedText) {
                resultBox.innerHTML = '<p>Could not detect text in the image.</p>';
                return;
            }

            equation.value = cleanedText;
            resultBox.innerHTML =
                '<p>Image processed successfully. Review the text and click Solve.</p>';
        })
        .catch((error) => {
            console.error(error);
            resultBox.innerHTML = '<p>Error processing image.</p>';
        });
});
