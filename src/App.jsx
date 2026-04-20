 import { useState } from 'react';
import {
  Container, Box, TextField, Select, FormControl,
  InputLabel, MenuItem, Typography,
  Button, CircularProgress, Grid
} from '@mui/material';
import axios from 'axios';
import './App.css';

function App() {
  const [emailContent, setEmailContent] = useState('');
  const [tone, setTone] = useState('');
  const [generateReply, setGenerateReply] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await axios.post(`${import.meta.env.VITE_API_URL}/email/api/generate`, {
        emailContent,
        tone,
      });

      const reply = response?.data?.reply || response?.data;
      if (!reply) throw new Error('Invalid API response');

      setGenerateReply(reply);
    } catch (err) {
      setError('Failed to generate reply.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generateReply || '')
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      });
  };

  return (
    <div className="app-bg">
      <Container maxWidth={false} className="outer-container">

        <Box className="main-card">

          <Typography variant="h4" className="title">
            AI Email Reply Generator
          </Typography>

          {/* 🔥 HORIZONTAL SIDEBY-SIDE PANELS */}
          <Grid container spacing={4} justifyContent="center" alignItems="stretch" direction="row" wrap="nowrap" className="grid-container">

            <Grid item xs={12} md={6} className="box-wrapper">
              <TextField
                fullWidth
                multiline
                label="Email Content"
                value={emailContent}
                onChange={(e) => setEmailContent(e.target.value)}
                className="square-box"
              />
            </Grid>

            <Grid item xs={12} md={6} className="box-wrapper">
              <TextField
                fullWidth
                multiline
                label="Generated Reply"
                value={generateReply}
                InputProps={{ readOnly: true }}
                className="square-box"
              />

    {generateReply && (
      <Button
        variant="outlined"
        className="copy-btn"
        onClick={handleCopy}
      >
        !!Copy To ClipBoard!!
      </Button>
    )}
{copied && (
                <Typography className="copied-text">
                  Copied!
                </Typography>
              )}
            </Grid>
          </Grid>

          {/* 🔽 CONTROLS CENTER */}
          <Box className="controls">

            <FormControl className="tone-select">
              <InputLabel>Tone</InputLabel>
              <Select
                value={tone}
                label="Tone"
                onChange={(e) => setTone(e.target.value)}
              >
                <MenuItem value="">None</MenuItem>
                <MenuItem value="Professional">Professional</MenuItem>
                <MenuItem value="Casual">Casual</MenuItem>
                <MenuItem value="Friendly">Friendly</MenuItem>
              </Select>
            </FormControl>

            <Button
              variant="contained"
              className="generate-btn"
              onClick={handleSubmit}
              disabled={!emailContent || loading}
            >
              {loading ? (
                <CircularProgress size={22} className="loader" />
              ) : (
                'Generate Reply'
              )}
            </Button>

          </Box>

          {error && <Typography className="error">{error}</Typography>}

          <Box className="about-section">
            <Typography variant="h5" className="about-title">
              About Us
            </Typography>
            <Box className="about-card">
              <Typography>
                Developer Name: <strong>Ankit Raj</strong>
              </Typography>
              <Typography>
                Contact Us: <strong>6202609571</strong>
              </Typography>
              <Typography>
                Email: <strong>ar313116p@gmail.com</strong>
              </Typography>
              <Button
                component="a"
                href="mailto:ar313116p@gmail.com"
                className="mailto-btn"
              >
                Send Email
              </Button>
            </Box>
          </Box>

        </Box>
      </Container>
    </div>
  );
}

export default App;