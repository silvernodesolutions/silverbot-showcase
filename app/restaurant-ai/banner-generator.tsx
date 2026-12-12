
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const runtime = "nodejs";

export const alt =
  "Restaurant AI — More Orders. Less Work. 24/7. | Silvernode Solutions";

export const size = {
  width: 1200,
  height: 627,
};

export const contentType = "image/png";

export default async function OpenGraphImage() {

  // Read the photograph directly from the project.
  // No external HTTP requests or old deployment dependencies.

  const imageBuffer = await readFile(
    join(process.cwd(), "public", "restaurant-ai.png")
  );

  const burgerImage =
    `data:image/png;base64,${imageBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#0b0f16",
          color: "#ffffff",
          fontFamily: "Arial, sans-serif",
          padding: "28px",
        }}
      >
        {/* Main content */}

        <div
          style={{
            display: "flex",
            flex: 1,
            alignItems: "center",
            justifyContent: "space-between",
            gap: "30px",
          }}
        >
          {/* Left text section */}

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              flex: 1,
            }}
          >
            <div
              style={{
                fontSize: 23,
                fontWeight: 400,
                marginBottom: 18,
                letterSpacing: 1,
              }}
            >
              RESTAURANT AI
            </div>

            <div
              style={{
                fontSize: 49,
                fontWeight: 700,
                lineHeight: 1.35,
              }}
            >
              MORE ORDERS.
            </div>

            <div
              style={{
                fontSize: 49,
                fontWeight: 700,
                lineHeight: 1.35,
              }}
            >
              LESS WORK.
            </div>

            <div
              style={{
                fontSize: 49,
                fontWeight: 700,
                color: "#25D366",
                lineHeight: 1.35,
              }}
            >
              24/7.
            </div>

            <div
              style={{
                fontSize: 23,
                marginTop: 12,
                lineHeight: 1.5,
              }}
            >
              Your WhatsApp. Your Restaurant. Automated.
            </div>

            <div
              style={{
                fontSize: 18,
                fontWeight: 500,
                color: "#a0a8b5",
                letterSpacing: 2,
                marginTop: 35,
              }}
            >
              SILVERNODE SOLUTIONS
            </div>
          </div>

          {/* Locally embedded burger photograph */}

          <img
            src={burgerImage}
            alt="Gourmet burger and fries"
            width={365}
            height={485}
            style={{
              objectFit: "cover",
              borderRadius: 16,
              flexShrink: 0,
            }}
          />
        </div>

        {/* Call to action */}

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#075e54",
            color: "#ffffff",
            width: "100%",
            height: 64,
            borderRadius: 9,
            fontSize: 25,
            fontWeight: 700,
            marginTop: 22,
          }}
        >
          EXPERIENCE THE DEMO
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
