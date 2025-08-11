import { useState, useEffect } from "react";
import { Card, CardContent, Typography, Button, Switch, Stack, Box } from "@mui/material";
import { Tilt } from "react-tilt";

const defaultOptions = {
  reverse: false,
  max: 35,
  perspective: 1000,
  scale: 1.1,
  speed: 1000,
  transition: true,
  axis: null,
  reset: true,
  easing: "cubic-bezier(.03,.98,.52,.99)",
};

export default function PricingSection() {
  const [billing, setBilling] = useState("annually");
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const prices = {
    annually: { basic: 19.99, professional: 24.99, master: 39.99 },
    monthly: { basic: 29.99, professional: 34.99, master: 49.99 },
  };

  const plans = [
    { name: "Basic", price: prices[billing].basic, storage: "500 GB Storage", users: "2 Users Allowed", send: "Send up to 3 GB" },
    { name: "Professional", price: prices[billing].professional, storage: "1 TB Storage", users: "5 Users Allowed", send: "Send up to 10 GB", highlighted: true },
    { name: "Master", price: prices[billing].master, storage: "2 TB Storage", users: "10 Users Allowed", send: "Send up to 20 GB" },
  ];

  return (
    <Box
      sx={{
        textAlign: "center",
        py: 6,
        background: "url(../images/bg-top.svg), url(../images/bg-bottom.svg)",
        backgroundRepeat: "no-repeat, no-repeat",
        backgroundPosition: "top right, left bottom",
        minHeight: "100vh",
      }}
    >
      <Typography sx={{ color: "#6d708d", fontWeight: "bold" }} variant="h4" gutterBottom>
        Our Pricing
      </Typography>

      <Stack direction="row" alignItems="center" justifyContent="center" spacing={1}>
        <Typography>Annually</Typography>
        <Switch
          checked={billing === "monthly"}
          onChange={(e) => setBilling(e.target.checked ? "monthly" : "annually")}
        />
        <Typography>Monthly</Typography>
      </Stack>

      <Stack direction={{ xs: "column", md: "row" }} spacing={5} justifyContent="center" mt={4}>
        {plans.map((plan, i) => {
          const CardContentEl = (
            <Card
              key={i}
              className="glow-card"
              sx={{
                width: 280,
                transform: plan.highlighted ? "scale(1.05)" : "none",
                background: plan.highlighted
                  ? "linear-gradient(to right, hsl(237, 73%, 79%), hsl(238, 63%, 64%))"
                  : "white",
                color: plan.highlighted ? "white" : "text.primary",
              }}
              elevation={4}
            >
              <CardContent>
                <Typography variant="h6" align="center" gutterBottom>
                  {plan.name}
                </Typography>
                <Typography variant="h3" fontWeight="bold" align="center" my={2}>
                  ${plan.price}
                </Typography>

                {[plan.storage, plan.users, plan.send].map((feature, idx, arr) => (
                  <Box
                    key={idx}
                    sx={{
                      py: 1.5,
                      textAlign: "center",
                      borderBottom: idx < arr.length - 1 ? "1px solid rgba(0,0,0,0.12)" : "none",
                    }}
                  >
                    <Typography variant="body2">{feature}</Typography>
                  </Box>
                ))}

                <Button
                  variant={plan.highlighted ? "contained" : "outlined"}
                  sx={{
                    mt: 2,
                    bgcolor: plan.highlighted ? "white" : undefined,
                    color: plan.highlighted ? "primary.main" : undefined,
                    "&:hover": { bgcolor: plan.highlighted ? "grey.200" : undefined },
                  }}
                  fullWidth
                >
                  Learn More
                </Button>
              </CardContent>
            </Card>
          );

          return isMobile ? CardContentEl : <Tilt key={i} options={defaultOptions}>{CardContentEl}</Tilt>;
        })}
      </Stack>
    </Box>
  );
}
