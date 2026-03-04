"use client";

//#region import
import { useState, KeyboardEvent } from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Paper from "@mui/material/Paper";
import Divider from "@mui/material/Divider";
import Snackbar from "@mui/material/Snackbar";
import { Copy, Trash, Add, Lock, Link } from "iconsax-react";
import { generateSxStyle } from "@/theme/generateSxStyle";
import { copyToClipboard } from "@/utils/clipboard";
//#endregion

const ADMIN_PIN = "2803";

interface IGeneratedUrl {
  name: string;
  url: string;
}

export default function GenerateUrlPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pin, setPin] = useState("");
  const [pinError, setPinError] = useState(false);
  const [guestName, setGuestName] = useState("");
  const [guestList, setGuestList] = useState<string[]>([]);
  const [generatedUrls, setGeneratedUrls] = useState<IGeneratedUrl[]>([]);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");

  const handlePinSubmit = () => {
    if (pin === ADMIN_PIN) {
      setIsAuthenticated(true);
      setPinError(false);
    } else {
      setPinError(true);
    }
  };

  const handlePinKeyPress = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter") {
      handlePinSubmit();
    }
  };

  const handleAddGuest = () => {
    if (guestName.trim() && !guestList.includes(guestName.trim())) {
      setGuestList([...guestList, guestName.trim()]);
      setGuestName("");
    }
  };

  const handleGuestKeyPress = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter") {
      handleAddGuest();
    }
  };

  const handleRemoveGuest = (index: number) => {
    setGuestList(guestList.filter((_, i) => i !== index));
  };

  const handleGenerateUrls = () => {
    const baseUrl = typeof window !== "undefined" ? window.location.origin : "";
    const urls = guestList.map((name) => ({
      name,
      url: `${baseUrl}/?name=${encodeURIComponent(name)}`,
    }));
    setGeneratedUrls(urls);
  };

  const handleCopyUrl = (url: string) => {
    copyToClipboard(url);
    setSnackbarMessage("URL copied to clipboard!");
    setSnackbarOpen(true);
  };

  const handleCopyAll = () => {
    const allUrls = generatedUrls.map((item) => `${item.name}: ${item.url}`).join("\n");
    copyToClipboard(allUrls);
    setSnackbarMessage(`${generatedUrls.length} URLs copied to clipboard!`);
    setSnackbarOpen(true);
  };

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  if (!isAuthenticated) {
    return (
      <Stack alignItems="center" justifyContent="center" sx={styles.authWrapper}>
        <Paper sx={styles.authCard}>
          <Stack alignItems="center" spacing={3}>
            <Stack alignItems="center" spacing={1}>
              <Lock size={48} color="#c09420" variant="Outline" />
              <Typography variant="h1" align="center">
                URL Generator
              </Typography>
              <Typography variant="body2" align="center" color="text.primary">
                Enter PIN to access
              </Typography>
            </Stack>

            <Stack spacing={2} width="100%">
              <TextField
                type="password"
                placeholder="Enter PIN"
                value={pin}
                onChange={(e) => {
                  setPin(e.target.value);
                  setPinError(false);
                }}
                onKeyPress={handlePinKeyPress}
                error={pinError}
                helperText={pinError ? "Invalid PIN" : ""}
                fullWidth
                autoFocus
              />
              <Button variant="contained" color="primary" fullWidth onClick={handlePinSubmit}>
                Submit
              </Button>
            </Stack>
          </Stack>
        </Paper>
      </Stack>
    );
  }

  return (
    <Box sx={styles.wrapper}>
      <Stack spacing={4} sx={styles.content}>
        <Stack alignItems="center" spacing={2}>
          <Link variant="Outline" color="currentColor" size={32} />
          <Typography variant="h1" align="center">
            Generate Guest URLs
          </Typography>
          <Typography variant="body2" align="center" color="text.primary">
            Add guest names and generate personalized invitation URLs
          </Typography>
        </Stack>

        <Stack spacing={2}>
          <Typography variant="subtitle1">Add Guests</Typography>
          <Stack direction="row" spacing={1}>
            <TextField
              placeholder="Enter guest name"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              onKeyPress={handleGuestKeyPress}
              fullWidth
              sx={{input: {height: 23}}}
            />
            <Button
              variant="contained"
              color="primary"
              onClick={handleAddGuest}
              startIcon={<Add size={20} color="currentColor" variant="Outline" />}
              sx={styles.addButton}
            >
              Add
            </Button>
          </Stack>

          {guestList.length > 0 && (
            <Paper sx={styles.guestListPaper}>
              <Stack spacing={1}>
                <Typography variant="subtitle1">
                  Guest List ({guestList.length})
                </Typography>
                <Divider />
                <Stack spacing={1} sx={styles.guestList}>
                  {guestList.map((name, index) => (
                    <Stack
                      key={index}
                      direction="row"
                      alignItems="center"
                      justifyContent="space-between"
                      sx={styles.guestItem}
                    >
                      <Typography variant="body2">{name}</Typography>
                      <IconButton
                        size="small"
                        onClick={() => handleRemoveGuest(index)}
                        sx={styles.deleteButton}
                      >
                        <Trash size={18} color="#d32f2f" variant="Outline" />
                      </IconButton>
                    </Stack>
                  ))}
                </Stack>
              </Stack>
            </Paper>
          )}

          {guestList.length > 0 && (
            <Button
              variant="contained"
              color="secondary"
              fullWidth
              onClick={handleGenerateUrls}
              sx={styles.generateButton}
            >
              Generate URLs
            </Button>
          )}
        </Stack>

        {generatedUrls.length > 0 && (
          <Stack spacing={2}>
            <Stack direction="row" alignItems="center" justifyContent="space-between">
              <Typography variant="subtitle1">
                Generated URLs ({generatedUrls.length})
              </Typography>
              <Button
                variant="outlined"
                color="primary"
                size="small"
                onClick={handleCopyAll}
                startIcon={<Copy size={16} color="currentColor" variant="Outline" />}
              >
                Copy All
              </Button>
            </Stack>

            <Paper sx={styles.urlListPaper}>
              <Stack spacing={2}>
                {generatedUrls.map((item, index) => (
                  <Stack key={index} spacing={1} sx={styles.urlItem}>
                    <Typography variant="subtitle2" color="secondary">
                      {item.name}
                    </Typography>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Typography
                        variant="caption"
                        sx={styles.urlText}
                      >
                        {item.url}
                      </Typography>
                      <IconButton
                        size="small"
                        onClick={() => handleCopyUrl(item.url)}
                        sx={styles.copyButton}
                      >
                        <Copy size={16} color="#c09420" variant="Outline" />
                      </IconButton>
                    </Stack>
                    {index < generatedUrls.length - 1 && <Divider />}
                  </Stack>
                ))}
              </Stack>
            </Paper>
          </Stack>
        )}
      </Stack>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        message={snackbarMessage}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      />
    </Box>
  );
}

//#region styles
const styles = generateSxStyle({
  authWrapper: {
    minHeight: "100vh",
    backgroundColor: "background.paper",
    padding: "24px",
  },
  authCard: {
    padding: "32px 24px",
    borderRadius: 2,
    maxWidth: 400,
    width: "100%",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
  },
  wrapper: {
    minHeight: "100vh",
    backgroundColor: "background.paper",
    padding: "24px",
  },
  content: {
    maxWidth: 600,
    margin: "0 auto",
    width: "100%",
  },
  addButton: {
    minWidth: 100,
  },
  guestListPaper: {
    padding: "16px",
    borderRadius: 1,
  },
  guestList: {
    maxHeight: 300,
    overflowY: "auto",
  },
  guestItem: {
    padding: "8px 12px",
    borderRadius: 1,
    backgroundColor: "background.default",
  },
  deleteButton: {
    padding: "4px",
  },
  generateButton: {
    height: 48,
  },
  urlListPaper: {
    padding: "16px",
    borderRadius: 1,
    backgroundColor: "background.default",
  },
  urlItem: {
    padding: "8px 0",
  },
  urlText: {
    flex: 1,
    wordBreak: "break-all",
    color: "text.primary",
    fontSize: "12px",
  },
  copyButton: {
    padding: "4px",
  },
});
//#endregion
