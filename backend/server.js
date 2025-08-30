const express = require('express');
const fetch = require('node-fetch');
const path = require('path');

const app = express();
const port = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

// This is a placeholder for your n8n webhook URL
const N8N_WEBHOOK_URL = 'YOUR_N8N_WEBHOOK_URL';

app.post('/api/generate', async (req, res) => {
    const { associateName, accountabilityReason, policyUrl } = req.body;

    // In a real application, you would trigger your n8n workflow here
    // For now, we will just return a mocked response
    if (N8N_WEBHOOK_URL === 'YOUR_N8N_WEBHOOK_URL') {
        return res.json({
            accountabilityText: `This is a mocked response.\n\nAssociate Name: ${associateName}\nReason: ${accountabilityReason}\nPolicy URL: ${policyUrl}`
        });
    }

    try {
        const response = await fetch(N8N_WEBHOOK_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(req.body),
        });

        if (!response.ok) {
            throw new Error('n8n workflow failed');
        }

        const result = await response.json();
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
});
