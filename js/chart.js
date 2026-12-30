import { PHARAOH_REIGNS, ERA_COLORS, ERA_LABELS } from "./data.js";
import { emitEventSelected } from "./events.js";

export function initChart() {
  const container = document.getElementById("d3-chart");
  const tooltip = document.getElementById("chart-tooltip");
  const filterBtns = document.querySelectorAll("#chart-filters .filter-btn");

  if (!container || !window.d3) return;

  function draw(eraFilter = "all") {
    container.innerHTML = "";
    const filtered =
      eraFilter === "all"
        ? PHARAOH_REIGNS
        : PHARAOH_REIGNS.filter((d) => d.era === eraFilter);

    const width = Math.max(720, container.clientWidth - 20);
    const height = 340;
    const margin = { top: 24, right: 20, bottom: 80, left: 48 };

    const svg = d3
      .select(container)
      .append("svg")
      .attr("viewBox", `0 0 ${width} ${height}`)
      .style("width", "100%")
      .style("height", "auto");

    const x = d3
      .scaleBand()
      .domain(filtered.map((d) => d.name))
      .range([margin.left, width - margin.right])
      .padding(0.28);

    const y = d3
      .scaleLinear()
      .domain([0, d3.max(PHARAOH_REIGNS, (d) => d.years) + 6])
      .nice()
      .range([height - margin.bottom, margin.top]);

    svg
      .append("g")
      .attr("transform", `translate(0,${height - margin.bottom})`)
      .call(d3.axisBottom(x))
      .selectAll("text")
      .attr("transform", "rotate(-32)")
      .style("text-anchor", "end")
      .style("fill", "#d8cebb")
      .style("font-size", "11px");

    svg
      .append("g")
      .attr("transform", `translate(${margin.left},0)`)
      .call(d3.axisLeft(y))
      .selectAll("text")
      .style("fill", "#d8cebb");

    svg
      .append("text")
      .attr("x", -height / 2 + 20)
      .attr("y", 14)
      .attr("transform", "rotate(-90)")
      .style("fill", "#e9cf77")
      .style("font-size", "12px")
      .text("მმართველობის წლები");

    svg
      .selectAll(".chart-bar")
      .data(filtered)
      .join("rect")
      .attr("class", "chart-bar")
      .attr("x", (d) => x(d.name))
      .attr("width", x.bandwidth())
      .attr("y", height - margin.bottom)
      .attr("height", 0)
      .attr("rx", 4)
      .attr("fill", (d) => ERA_COLORS[d.era])
      .on("mouseenter", (event, d) => {
        tooltip.classList.remove("hidden");
        tooltip.innerHTML = `<strong>${d.name}</strong><br/>მმართველობა: ${d.years} წელი<br/>${ERA_LABELS[d.era]}`;
      })
      .on("mousemove", (event) => {
        tooltip.style.left = `${event.clientX + 14}px`;
        tooltip.style.top = `${event.clientY - 18}px`;
      })
      .on("mouseleave", () => {
        tooltip.classList.add("hidden");
      })
      .on("click", (_, d) => {
        emitEventSelected(d.eventId, "chart");
        document.getElementById("timeline-section").scrollIntoView({ behavior: "smooth" });
      })
      .transition()
      .duration(600)
      .attr("y", (d) => y(d.years))
      .attr("height", (d) => height - margin.bottom - y(d.years));
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      draw(btn.dataset.era);
    });
  });

  draw("all");
}
