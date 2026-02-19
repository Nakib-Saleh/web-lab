let express = require('express');
let mongoose = require('mongoose');
let dotenv = require('dotenv');
let path = require('path');

dotenv.config();

let app = express();

app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

mongoose.connect(process.env.MongoDB_URI)
    .then(function () {
        console.log('Connected to MongoDB');
    })
    .catch(function (error) {
        console.log('MongoDB connection error:', error);
    });

let apiRoutes = require('./routes/api');
app.use('/api', apiRoutes);

app.get('/', function (req, res) {
    res.json({ message: 'Welcome to FreshTrack+ API' });
});

let PORT = process.env.PORT || 3001;
app.listen(PORT, function () {
    console.log('Server running on port ' + PORT);
});
