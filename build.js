const fs = require('fs');

const talks = JSON.parse(fs.readFileSync('talks.json', 'utf-8'));
const css = fs.readFileSync('style.css', 'utf-8');
const js = fs.readFileSync('script.js', 'utf-8');
let template = fs.readFileSync('template.html', 'utf-8');

const scheduleHtml = talks.map(talk => {
    return `
        <div class=\"slot talk\" data-categories=\"${talk.categories.join(',').toLowerCase()}\">
            <div class=\"time\">${talk.startTime} - ${talk.endTime}</div>
            <div class=\"title\">${talk.title}</div>
            <div class=\"speakers\"><strong>Speakers:</strong> ${talk.speakers.join(', ')}</div>
            <div class=\"categories\"><strong>Categories:</strong> ${talk.categories.map(c => `<span class=\"category\">${c}</span>`).join(' ')}</div>
            <div class=\"description\">${talk.description}</div>
        </div>
    `;
}).join('') + `
<div class=\"slot lunch\">
    <div class=\"time\">01:20 PM - 02:20 PM</div>
    <div>Lunch Break</div>
</div>
`;

template = template.replace('<!-- Schedule will be injected here -->', scheduleHtml);
template = template.replace('/* Styles will be injected here */', css);
template = template.replace('// Script will be injected here', js);

if (!fs.existsSync('dist')){
    fs.mkdirSync('dist');
}

fs.writeFileSync('dist/index.html', template);

console.log('Website has been generated in dist/index.html');
