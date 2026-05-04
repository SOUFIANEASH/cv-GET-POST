/**
 

/**
 * Builds the weekly schedule table dynamically.
 * Called from lib_jq.js inside $(document).ready()
 *
 * @param {string}   containerId  - id of the container <div>
 * @param {string[]} days         - day label strings
 * @param {string[]} timeSlots    - time strings e.g. ["09:00","10:00",...]
 * @param {Object[]} courses      - course descriptor objects:
 *   { name, type, room, days:[colIndices], startRow, rowSpan, colorClass }
 */
function buildScheduleTable(containerId, days, timeSlots, courses) {
  var container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = "";

  var table = document.createElement("table");
  table.className = "schedule-table";

  /* Caption */
  var caption = document.createElement("caption");
  caption.textContent = "Weekly Schedule";
  table.appendChild(caption);

  /* Header row */
  var thead = document.createElement("thead");
  var headerRow = document.createElement("tr");
  var thTime = document.createElement("th");
  thTime.textContent = "Time";
  headerRow.appendChild(thTime);
  days.forEach(function(day) {
    var th = document.createElement("th");
    th.textContent = day;
    headerRow.appendChild(th);
  });
  thead.appendChild(headerRow);
  table.appendChild(thead);

  /* Pre-mark occupied cells */
  var occupied = [];
  for (var r = 0; r < timeSlots.length; r++) {
    occupied[r] = [];
    for (var c = 0; c < days.length; c++) {
      occupied[r][c] = false;
    }
  }
  courses.forEach(function(course) {
    course.days.forEach(function(colIdx) {
      for (var r = course.startRow; r < course.startRow + course.rowSpan; r++) {
        if (r < timeSlots.length) occupied[r][colIdx] = true;
      }
    });
  });

  /* Build tbody */
  var tbody = document.createElement("tbody");
  for (var rowIdx = 0; rowIdx < timeSlots.length; rowIdx++) {
    var tr = document.createElement("tr");

    var tdTime = document.createElement("td");
    tdTime.textContent = timeSlots[rowIdx];
    tr.appendChild(tdTime);

    for (var colIdx = 0; colIdx < days.length; colIdx++) {
      var matched = null;
      for (var ci = 0; ci < courses.length; ci++) {
        if (courses[ci].startRow === rowIdx &&
            courses[ci].days.indexOf(colIdx) !== -1) {
          matched = courses[ci];
          break;
        }
      }
      if (matched) {
        var td = document.createElement("td");
        td.className = matched.colorClass || "";
        td.rowSpan   = matched.rowSpan || 1;
        td.innerHTML = "<strong>" + matched.name + "</strong><br>" +
                       matched.type + "<br>" + matched.room;
        tr.appendChild(td);
      } else if (!occupied[rowIdx][colIdx]) {
        tr.appendChild(document.createElement("td"));
      }
    }
    tbody.appendChild(tr);
  }
  table.appendChild(tbody);
  container.appendChild(table);
}
