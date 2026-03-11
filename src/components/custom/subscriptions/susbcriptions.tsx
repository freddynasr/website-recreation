"use client";
import React, { useState } from "react";
import { SubscriptionPlans } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const Susbcriptions = () => {
  const [period, setPeriod] = useState<"Monthly" | "Annually">("Monthly");

  const getDisplayPrice = (monthlyPrice: number, annualPrice: number) => {
    if (period === "Monthly") {
      return `$${monthlyPrice.toFixed(2)}`;
    }

    return `$${annualPrice.toFixed(2)}`;
  };

  return (
    <section id="pricing" className="pricingSection">
      <div className="billing-toggle">
        <button
          type="button"
          className={`pill ${period === "Monthly" ? "active" : null}`}
          onClick={() => {
            setPeriod("Monthly");
          }}>
          Monthly
        </button>
        <button
          type="button"
          className={`pill ${period === "Annually" ? "active " : null}`}
          onClick={() => {
            setPeriod("Annually");
          }}>
          Annually
        </button>
      </div>

      <div className="pricingGrid">
        {SubscriptionPlans.map((plan) => (
          <div
            key={plan.name}
            className={`pricingCard ${plan.isPopular ? "isPopular" : ""}`}>
            {plan.isPopular && <div className="popularBadge">Most Popular</div>}

            <h3>{plan.name}</h3>
            <p className="priceLine">
              <span>
                {getDisplayPrice(plan.monthlyPrice, plan.annualPrice)}
              </span>
              <span>{period === "Monthly" ? "/ month" : "/ year"}</span>
            </p>

            <ul>
              {plan.features.map((feature) => (
                <li key={feature}>
                  <Check size={16} />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <Button variant={plan.isPopular ? "default" : "outline"}>
              {plan.ctaLabel}
            </Button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Susbcriptions;
