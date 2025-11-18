import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  IconButton,
  Box,
  useTheme,
  Fade,
} from "@mui/material";
import { Link, Routes, Route, Outlet } from "react-router-dom";
import Home from "./Home.jsx";
import About from "./About.jsx";
import NotFound from "./NotFound.jsx";
import styles from "./App.module.css";
import { AuthContext } from "./AuthProvider.jsx";
import { ThemeContext } from "./ThemeContext.jsx";
import { useContext, useState, useEffect } from "react";
import { Brightness4, Brightness7 } from "@mui/icons-material";

function App() {
  function Layout() {
    const { isLogged, logout, login } = useContext(AuthContext);
    const { mode, toggleTheme } = useContext(ThemeContext);
    const theme = useTheme();
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
      const timer = setTimeout(() => setLoaded(true), 300);
      return () => clearTimeout(timer);
    }, []);

    return (
      <>
        <AppBar
          position="fixed"
          sx={{
            background:
              mode === "light"
                ? "linear-gradient(90deg, #6a11cb 0%, #2575fc 100%)"
                : "linear-gradient(90deg, #0f2027, #203a43, #2c5364)",
            boxShadow:
              "0px 3px 15px rgba(0, 0, 0, 0.3), inset 0px -2px 10px rgba(255,255,255,0.15)",
            transition: "background 0.5s ease",
          }}
        >
          <Toolbar sx={{ justifyContent: "space-between" }}>
            {/* Dynamic RBS Logo */}
            <Typography
              variant="h5"
              sx={{
                fontWeight: 800,
                letterSpacing: 1.2,
                textShadow:
                  "0 0 10px rgba(255,255,255,0.6), 0 0 20px rgba(33,150,243,0.7)",
                background: "linear-gradient(45deg, #ff8a00, #e52e71)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                fontFamily: "'Poppins', sans-serif",
                transition: "all 0.4s ease",
                "&:hover": {
                  transform: "scale(1.08)",
                  textShadow:
                    "0 0 15px rgba(255,255,255,0.8), 0 0 25px rgba(33,150,243,0.8)",
                },
              }}
            >
              RBS
            </Typography>

            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              {isLogged ? (
                <>
                  <Link className={styles.link} to="/">
                    Home
                  </Link>
                  <Link className={styles.link} to="/about">
                    About
                  </Link>
                  <Link className={styles.link} to="/does-not-exist">
                    404 Test
                  </Link>
                  <Link className={styles.link} onClick={logout}>
                    Logout
                  </Link>
                </>
              ) : (
                <Link className={styles.link} onClick={login}>
                  Login with ServiceNow
                </Link>
              )}

              <IconButton
                sx={{
                  color: "#fff",
                  backgroundColor: "rgba(255,255,255,0.2)",
                  "&:hover": {
                    backgroundColor: "rgba(255,255,255,0.35)",
                    transform: "rotate(20deg)",
                  },
                  transition: "all 0.3s ease",
                }}
                onClick={toggleTheme}
                title={`Switch to ${mode === "light" ? "dark" : "light"} mode`}
              >
                {mode === "light" ? <Brightness4 /> : <Brightness7 />}
              </IconButton>
            </Box>
          </Toolbar>
        </AppBar>

        <Fade in={loaded} timeout={800}>
          <Container
            sx={{
              mt: 12,
              mb: 6,
              p: 4,
              minHeight: "80vh",
              borderRadius: 3,
              backgroundColor:
                mode === "light"
                  ? "rgba(255, 255, 255, 0.95)"
                  : "rgba(28, 28, 28, 0.9)",
              boxShadow:
                mode === "light"
                  ? "0 6px 24px rgba(0,0,0,0.15)"
                  : "0 6px 24px rgba(255,255,255,0.05)",
              transition: "all 0.4s ease",
            }}
          >
            <Outlet />
          </Container>
        </Fade>
      </>
    );
  }

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
