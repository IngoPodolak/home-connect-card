## Much faster overview

- The overview card recalculated every appliance on every state change in Home Assistant. It now only does so when one of the appliance's own entities changes, and every 30 seconds for the remaining time.
- Hidden helper cards no longer refresh themselves several times per second.
- Appliances with the same remaining time keep their order.
