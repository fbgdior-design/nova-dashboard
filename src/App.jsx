function App() {
  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background:
          "radial-gradient(circle at top left, #2563eb 0%, #0f172a 45%, #020617 100%)",
        color: "white",
        fontFamily: "Arial",
      }}
    >
      {/* SIDEBAR */}
      <div
        style={{
          width: "250px",
          background: "rgba(255,255,255,0.05)",
          backdropFilter: "blur(20px)",
          borderRight: "1px solid rgba(255,255,255,0.1)",
          padding: "40px 30px",
        }}
      >
        <h1
          style={{
            fontSize: "38px",
            marginBottom: "70px",
            fontWeight: "bold",
          }}
        >
          NovaDash
        </h1>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "35px",
            fontSize: "22px",
            color: "#dbeafe",
            fontWeight: "600",
          }}
        >
          <p>Dashboard</p>
          <p>Analytics</p>
          <p>Transactions</p>
          <p>Wallet</p>
          <p>Statistics</p>
          <p>Settings</p>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div
        style={{
          flex: 1,
          padding: "50px",
        }}
      >
        {/* TOP BAR */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "50px",
          }}
        >
          <div>
            <h1
              style={{
                fontSize: "64px",
                marginBottom: "10px",
                lineHeight: "1",
              }}
            >
              Dashboard Overview
            </h1>

            <p
              style={{
                color: "#cbd5e1",
                fontSize: "22px",
              }}
            >
              Welcome back, Madison 👋
            </p>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "20px",
            }}
          >
            <button
              style={{
                background: "#e0ff00",
                border: "none",
                padding: "20px 38px",
                borderRadius: "18px",
                fontWeight: "bold",
                fontSize: "18px",
                cursor: "pointer",
                boxShadow: "0 0 30px rgba(224,255,0,0.7)",
              }}
            >
              Generate Report
            </button>

            <div
              style={{
                width: "55px",
                height: "55px",
                borderRadius: "50%",
                background: "#7dd3fc",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: "bold",
                fontSize: "20px",
              }}
            >
              M
            </div>
          </div>
        </div>

        {/* CARDS */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "30px",
            marginBottom: "40px",
          }}
        >
          {/* Revenue */}
          <div
            style={{
              background: "rgba(255,255,255,0.12)",
              border: "1px solid rgba(255,255,255,0.15)",
              borderRadius: "30px",
              padding: "40px",
              backdropFilter: "blur(20px)",
              boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
            }}
          >
            <p
              style={{
                color: "#cbd5e1",
                marginBottom: "15px",
                fontSize: "18px",
              }}
            >
              Revenue
            </p>

            <h2
              style={{
                fontSize: "64px",
              }}
            >
              $48,200
            </h2>
          </div>

          {/* Customers */}
          <div
            style={{
              background: "rgba(255,255,255,0.12)",
              border: "1px solid rgba(255,255,255,0.15)",
              borderRadius: "30px",
              padding: "40px",
              backdropFilter: "blur(20px)",
              boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
            }}
          >
            <p
              style={{
                color: "#cbd5e1",
                marginBottom: "15px",
                fontSize: "18px",
              }}
            >
              Customers
            </p>

            <h2
              style={{
                fontSize: "64px",
              }}
            >
              12,840
            </h2>
          </div>

          {/* Growth */}
          <div
            style={{
              background: "rgba(255,255,255,0.12)",
              border: "1px solid rgba(255,255,255,0.15)",
              borderRadius: "30px",
              padding: "40px",
              backdropFilter: "blur(20px)",
              boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
            }}
          >
            <p
              style={{
                color: "#cbd5e1",
                marginBottom: "15px",
                fontSize: "18px",
              }}
            >
              Growth
            </p>

            <h2
              style={{
                fontSize: "64px",
              }}
            >
              +28%
            </h2>
          </div>

          {/* Activity */}
          <div
            style={{
              background: "linear-gradient(135deg, #06b6d4, #3b82f6)",
              borderRadius: "30px",
              padding: "40px",
              boxShadow: "0 0 40px rgba(59,130,246,0.5)",
            }}
          >
            <p
              style={{
                marginBottom: "15px",
                fontSize: "18px",
              }}
            >
              Active Users
            </p>

            <h2
              style={{
                fontSize: "64px",
              }}
            >
              8.4K
            </h2>
          </div>
        </div>

        {/* ANALYTICS */}
        <div
          style={{
            background: "rgba(255,255,255,0.12)",
            border: "1px solid rgba(255,255,255,0.15)",
            borderRadius: "35px",
            padding: "50px",
            backdropFilter: "blur(20px)",
            boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
          }}
        >
          <h2
            style={{
              fontSize: "46px",
              marginBottom: "50px",
              textAlign: "center",
            }}
          >
            Performance Analytics
          </h2>

          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "center",
              gap: "30px",
              height: "300px",
            }}
          >
            {[120, 220, 160, 300, 190].map((height, index) => (
              <div
                key={index}
                style={{
                  width: "70px",
                  height: `${height}px`,
                  borderRadius: "20px",
                  background:
                    index % 2 === 0
                      ? "#e0ff00"
                      : "linear-gradient(to top, #38bdf8, #bae6fd)",
                  boxShadow:
                    index % 2 === 0
                      ? "0 0 25px rgba(224,255,0,0.9)"
                      : "0 0 25px rgba(56,189,248,0.8)",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
