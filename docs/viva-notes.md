# Viva notes — TRACKPATH

**What is the project?**  
TRACKPATH is an investigation of the request/response process behind a courier tracking search. We observe a real public courier portal with Chrome DevTools and explain what the browser sends and receives.

**Why is the report site static?**  
The assigned work is to investigate a public website and present evidence. A separate backend/database is not required. The static site organizes the findings; it is not pretending to be Delhivery's production system.

**Client and server:**  
The client is the browser used by the customer. The server receives the HTTP request, processes it and sends an HTTP response.

**GET:**  
GET asks the server to retrieve information. The verified Delhivery tracking lookup uses GET with the AWB as a query parameter (`?wbn=123456789012`).

**Fetch/XHR:**  
A browser request made by JavaScript to retrieve data without reloading the whole page.

**200:**  
The HTTP request succeeded. The returned application data can still say that a parcel was not found.

**304:**  
The cached copy has not changed; the browser can reuse its local copy.

**404:**  
The requested resource or route was not found. No 404 response was observed in either verified capture; its meaning is explained conceptually.

**Why can a second visit be faster?**  
The browser can reuse cached resources rather than downloading them again. Conditional validation may return 304.

**Frontend performance improvements:**  
Optimize images, CSS and JavaScript; reduce render-blocking work; defer non-critical resources.

**Backend performance improvements:**  
Improve server response time, application processing, database queries and API performance.

**Why is the database shown in the diagram if DevTools cannot show it?**  
The diagram explains the logical request path. The browser exposes the public HTTP endpoint, not private database queries. That boundary is explicitly labelled.
