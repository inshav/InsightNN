
import { useEffect, useRef } from "react";
import * as d3 from "d3";

export default function ChartCard({ data = [] }) {
  const chartRef = useRef(null);

  useEffect(() => {
    if (!chartRef.current) return;

    const validData = data
      .map((item) => ({
        month: String(item.month ?? ""),
        revenue: Number(item.revenue),
      }))
      .filter(
        (item) =>
          item.month &&
          Number.isFinite(item.revenue)
      )
      .sort((a, b) =>
        a.month.localeCompare(b.month)
      );

    const svg = d3.select(chartRef.current);

    svg.selectAll("*").remove();

    if (!validData.length) return;

    const width = 800;
    const height = 320;

    const margin = {
      top: 20,
      right: 25,
      bottom: 50,
      left: 75,
    };

    const burgundy = "#670626";
    const sage = "#BAD797";
    const muted = "#73796C";
    const gridColor = "#E2E9D9";

    // X Scale
    const months = validData.map((d) => d.month);

    const x = d3.scalePoint()
      .domain(months)
      .range([margin.left, width - margin.right]);

    // Y Scale
    const maxRevenue = d3.max(
      validData,
      (d) => d.revenue
    );

    const y = d3.scaleLinear()
      .domain([
        0,
        maxRevenue > 0 ? maxRevenue * 1.15 : 1,
      ])
      .nice()
      .range([
        height - margin.bottom,
        margin.top,
      ]);

    // Currency Formatting
    const formatCurrency = (value) =>
      `₹${Math.round(value / 1000)}k`;

    const formatExactCurrency = (value) =>
      `₹${value.toLocaleString("en-IN", {
        maximumFractionDigits: 2,
      })}`;

    // Format YYYY-MM as Jan '24
    const parseMonth = d3.timeParse("%Y-%m");

    const formatMonth = (month) => {
      const parsedDate = parseMonth(month);

      return parsedDate
        ? d3.timeFormat("%b '%y")(parsedDate)
        : month;
    };

    // Display approximately 7 labels
    const tickInterval = Math.max(
      1,
      Math.ceil(months.length / 7)
    );

    const visibleMonths = months.filter(
      (_, index) =>
        index % tickInterval === 0 ||
        index === months.length - 1
    );

    // Revenue Line
    const line = d3.line()
      .x((d) => x(d.month))
      .y((d) => y(d.revenue))
      .curve(d3.curveMonotoneX);

    svg
      .attr("viewBox", `0 0 ${width} ${height}`)
      .attr("preserveAspectRatio", "xMidYMid meet");

    // Gridlines
    svg.append("g")
      .attr("transform", `translate(${margin.left},0)`)
      .call(
        d3.axisLeft(y)
          .ticks(5)
          .tickSize(
            -(width - margin.left - margin.right)
          )
          .tickFormat("")
      )
      .call((g) =>
        g.select(".domain").remove()
      )
      .call((g) =>
        g.selectAll("line")
          .attr("stroke", gridColor)
          .attr("stroke-dasharray", "4 4")
      );

    // X Axis
    svg.append("g")
      .attr(
        "transform",
        `translate(0,${height - margin.bottom})`
      )
      .call(
        d3.axisBottom(x)
          .tickValues(visibleMonths)
          .tickFormat(formatMonth)
      )
      .call((g) =>
        g.select(".domain")
          .attr("stroke", gridColor)
      )
      .call((g) =>
        g.selectAll("text")
          .attr("fill", muted)
          .attr("font-size", "12px")
          .attr("dy", "1em")
      );

    // Y Axis
    svg.append("g")
      .attr("transform", `translate(${margin.left},0)`)
      .call(
        d3.axisLeft(y)
          .ticks(5)
          .tickFormat(formatCurrency)
      )
      .call((g) =>
        g.select(".domain").remove()
      )
      .call((g) =>
        g.selectAll("text")
          .attr("fill", muted)
          .attr("font-size", "12px")
      );

    // Revenue Line
    svg.append("path")
      .datum(validData)
      .attr("fill", "none")
      .attr("stroke", burgundy)
      .attr("stroke-width", 3)
      .attr("stroke-linecap", "round")
      .attr("d", line);

    // Data Points
    const points = svg.selectAll(".point")
      .data(validData)
      .join("circle")
      .attr("class", "point")
      .attr("cx", (d) => x(d.month))
      .attr("cy", (d) => y(d.revenue))
      .attr("r", 5)
      .attr("fill", sage)
      .attr("stroke", burgundy)
      .attr("stroke-width", 2)
      .style("cursor", "pointer");

    // Tooltip
    const tooltip = d3.select(
      chartRef.current.parentNode
    )
      .append("div")
      .attr("class", "chart-tooltip")
      .style("position", "absolute")
      .style("display", "none")
      .style("background", burgundy)
      .style("color", "#FFFFFF")
      .style("padding", "9px 12px")
      .style("border-radius", "8px")
      .style("font-size", "12px")
      .style("pointer-events", "none")
      .style("z-index", "10");

    points
      .on("mouseenter", function (event, d) {
        d3.select(this)
          .transition()
          .duration(150)
          .attr("r", 8);

        tooltip
          .style("display", "block")
          .text(
            `${formatMonth(d.month)} | Revenue: ${formatExactCurrency(d.revenue)}`
          );
      })
      .on("mousemove", function (event) {
        const [mouseX, mouseY] = d3.pointer(
          event,
          chartRef.current.parentNode
        );

        tooltip
          .style("left", `${mouseX + 12}px`)
          .style("top", `${mouseY - 45}px`);
      })
      .on("mouseleave", function () {
        d3.select(this)
          .transition()
          .duration(150)
          .attr("r", 5);

        tooltip.style("display", "none");
      });

    return () => {
      tooltip.remove();
    };

  }, [data]);

  return (
    <div className="relative rounded-2xl border border-[#E2E9D9] bg-white p-6 shadow-sm">

      <div className="mb-5">
        <h3 className="font-bold text-[#670626]">
          Revenue Overview
        </h3>

        <p className="text-sm text-[#73796C]">
          Monthly revenue performance
        </p>
      </div>

      {data.length === 0 ? (
        <p className="py-12 text-center text-sm text-[#73796C]">
          Upload business data to view your revenue chart.
        </p>
      ) : (
        <svg
          ref={chartRef}
          className="h-auto w-full"
          role="img"
          aria-label="Monthly revenue line chart"
        />
      )}

    </div>
  );
}
