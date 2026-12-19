
import streamlit as st
import math

st.set_page_config(page_title="MandiWise AI", page_icon="🌱", layout="wide")

st.title("🌱 MandiWise AI")
st.subheader("Sell Smart, Not Fast")
st.write("Find better markets and calculate your expected profit.")

st.divider()

st.header("1. Farmer Details")

vegetable = st.selectbox(
    "Select Vegetable",
    ["Tomato", "Onion", "Potato", "Brinjal", "Carrot", "Cabbage", "Other"]
)

location = st.selectbox(
    "Your Location",
    ["Hyderabad", "Guntur", "Warangal", "Vijayawada", "Other"]
)

quantity = st.number_input("Quantity (kg)", min_value=1, value=100)
grade = st.selectbox("Vegetable Quality", ["A", "B", "C"])
harvest_date = st.date_input("Harvest Date")
transport = st.number_input("Transport Cost (₹)", min_value=0, value=500)
storage = st.number_input("Storage Cost per Day (₹)", min_value=0, value=100)
handling = st.number_input("Handling Cost (₹)", min_value=0, value=100)
wait_days = st.number_input("Days to Wait Before Selling", min_value=0, max_value=7, value=0)

st.divider()
st.header("2. Market Price Details")

market_prices = {
    "Hyderabad": {"Bowenpally": 25, "Gudimalkapur": 23, "Monda Market": 22},
    "Guntur": {"Guntur Market": 24, "Vijayawada Market": 26, "Tenali Market": 22},
    "Warangal": {"Warangal Market": 23, "Hyderabad Market": 25, "Khammam Market": 24},
    "Vijayawada": {"Vijayawada Market": 26, "Guntur Market": 24, "Tenali Market": 22},
    "Other": {"Nearby Market 1": 24, "Nearby Market 2": 22, "Nearby Market 3": 25}
}

base_prices = {
    "Tomato": 25, "Onion": 30, "Potato": 22,
    "Brinjal": 28, "Carrot": 35, "Cabbage": 20, "Other": 25
}

prices = market_prices.get(location, market_prices["Other"])
price_factor = base_prices[vegetable] / 25
prices = {name: round(price * price_factor, 2) for name, price in prices.items()}

st.info("Demo market prices are illustrative, not live mandi prices. Enter actual quotes before making a selling decision.")

st.subheader("3. Compare Markets")

results = []
grade_factor = {"A": 1.12, "B": 1.0, "C": 0.82}
spoilage_factor = {"A": 0.85, "B": 1.0, "C": 1.35}

for market, price in prices.items():
    selling_price = price * grade_factor[grade]
    revenue = quantity * selling_price
    spoilage_rate = min(0.85, max(0.01, 0.02 * spoilage_factor[grade] * max(1, wait_days + 1)))
    spoilage_cost = revenue * spoilage_rate
    transport_cost = transport
    storage_cost = storage * wait_days
    total_cost = transport_cost + storage_cost + handling + spoilage_cost
    profit = revenue - total_cost

    results.append({
        "Market": market,
        "Price per kg (₹)": round(selling_price, 2),
        "Revenue (₹)": round(revenue, 2),
        "Spoilage (₹)": round(spoilage_cost, 2),
        "Total Costs (₹)": round(total_cost, 2),
        "Net Profit (₹)": round(profit, 2)
    })

results.sort(key=lambda x: x["Net Profit (₹)"], reverse=True)

st.dataframe(results, use_container_width=True)

best = results[0]
st.success(f"Best market: {best['Market']} | Expected net profit: ₹{best['Net Profit (₹)']:,.2f}")

st.divider()
st.header("4. Compare Trader Offer")

offer = st.number_input("Trader offer per kg (₹)", min_value=0.0, value=24.0)
offer_revenue = quantity * offer
offer_spoilage = offer_revenue * 0.02 * spoilage_factor[grade]
offer_profit = offer_revenue - offer_spoilage - (storage * wait_days) - handling

st.metric("Trader expected net proceeds", f"₹{offer_profit:,.2f}")

if offer_profit > best["Net Profit (₹)"]:
    st.success("Trader offer is better based on these estimates.")
else:
    st.warning("A market option may provide better estimated profit.")

st.caption("MandiWise AI — Sell Smart, Not Fast | Demo estimates only.")

streamlit
google-genai
