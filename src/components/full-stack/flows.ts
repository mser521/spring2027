// Data for FullStackFlowDiagram: the boxes, the arrow paths, and the step-by-step flows.
// Edit this file to change the architecture or add a flow; the engine in FullStackFlowDiagram.tsx does not change.

export type NodeKind = 'client' | 'container' | 'app' | 'inner';

export interface FlowNode {
  id: string;
  kind: NodeKind;
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sub?: string;
}

/** req = request (blue), res = response (green), int = happens inside one container or program (gray). */
export type HopKind = 'req' | 'res' | 'int';

export interface Hop {
  kind: HopKind;
  from: string;
  to: string;
  /** SVG path the packet travels along. */
  d: string;
  /** Short chip text that travels with the packet. */
  chip: string;
  title: string;
  /** What goes over the wire (HTTP, SQL) or the code that runs. */
  wire: string;
  effect: string;
  /** Extra boxes to highlight besides `from` and `to`. */
  also?: string[];
}

export interface Flow {
  id: string;
  tab: string;
  intro: string;
  hops: Hop[];
}

export const NODES: FlowNode[] = [
  { id: 'browser', kind: 'client', x: 10, y: 40, w: 180, h: 340, label: 'Browser' },
  { id: 'app', kind: 'app', x: 25, y: 100, w: 150, h: 70, label: 'React app', sub: 'JS bundle running here' },
  { id: 'dom', kind: 'app', x: 25, y: 260, w: 150, h: 70, label: 'Page', sub: 'what you see (DOM)' },

  { id: 'rc', kind: 'container', x: 250, y: 40, w: 200, h: 170, label: 'React container' },
  { id: 'nginx', kind: 'inner', x: 265, y: 80, w: 170, h: 50, label: 'Web server', sub: 'nginx' },
  { id: 'bundle', kind: 'inner', x: 265, y: 140, w: 170, h: 55, label: 'Transpiled bundle', sub: 'JS · HTML · CSS' },

  { id: 'fc', kind: 'container', x: 520, y: 40, w: 250, h: 340, label: 'FastAPI container' },
  { id: 'routes', kind: 'inner', x: 540, y: 80, w: 190, h: 60, label: 'FastAPI', sub: 'route functions' },
  { id: 'pydantic', kind: 'inner', x: 540, y: 170, w: 190, h: 60, label: 'Pydantic', sub: 'validation and JSON' },
  { id: 'sqla', kind: 'inner', x: 540, y: 260, w: 190, h: 60, label: 'SQLAlchemy', sub: 'async ORM' },

  { id: 'dc', kind: 'container', x: 830, y: 40, w: 170, h: 340, label: 'DB container' },
  { id: 'pg', kind: 'inner', x: 845, y: 80, w: 140, h: 250, label: 'PostgreSQL' },
  { id: 'tables', kind: 'inner', x: 860, y: 200, w: 110, h: 100, label: 'tables' },
];

// Reusable paths
const REQUEST_TO_API = 'M175,150 H235 V300 H475 V105 H540'; // browser to FastAPI, under the React container
const RESPONSE_FROM_API = 'M540,125 H495 V335 H215 V165 H175'; // FastAPI back to the browser
const ROUTES_TO_SQLA = 'M730,110 H750 V290 H730';
const SQLA_TO_ROUTES = 'M730,300 H760 V125 H730';
const SQLA_TO_DB = 'M730,265 H845';
const DB_TO_SQLA = 'M845,300 H730';
const APP_TO_DOM = 'M100,170 V260';

export const FLOWS: Flow[] = [
  {
    id: 'load',
    tab: '1. Load the app (GET)',
    intro:
      'Before any data moves, the browser needs the program it will run. The React container only serves files; it never talks to the database.',
    hops: [
      {
        kind: 'req',
        from: 'app',
        to: 'nginx',
        d: 'M175,110 H265',
        chip: 'GET /',
        title: 'The browser asks for the page',
        wire: 'GET / HTTP/1.1\nHost: myapp.com',
        effect: 'You open the URL. The browser sends a GET request to the web server in the React container.',
      },
      {
        kind: 'res',
        from: 'bundle',
        to: 'app',
        d: 'M265,165 H175',
        chip: 'HTML + JS bundle',
        title: 'The server sends the transpiled program',
        wire: '200 OK\nContent-Type: text/html\n\n<script src="/assets/index-3f9a.js"></script>',
        effect:
          'Browsers cannot run JSX, so the build step already transpiled it into plain JavaScript. The server just returns these static files. No Python and no database yet.',
      },
      {
        kind: 'int',
        from: 'app',
        to: 'dom',
        d: APP_TO_DOM,
        chip: 'render',
        title: 'The browser runs the program',
        wire: 'root.render(<App />)',
        effect: 'The browser executes the JavaScript and React draws the page. There is no course data yet; the app has to ask the API for it.',
      },
    ],
  },
  {
    id: 'read',
    tab: '2. Read data (GET)',
    intro:
      'The program is running in the browser. Now it asks the API for data. The request goes straight to FastAPI, not through the React container.',
    hops: [
      {
        kind: 'req',
        from: 'app',
        to: 'routes',
        d: REQUEST_TO_API,
        chip: 'GET /courses',
        title: 'React asks the API for data',
        wire: 'fetch("http://api.myapp.com/courses")\n\nGET /courses HTTP/1.1\nAccept: application/json',
        effect: 'Your React code, running in the browser, calls fetch. The GET request travels to the FastAPI container.',
      },
      {
        kind: 'int',
        from: 'routes',
        to: 'sqla',
        d: ROUTES_TO_SQLA,
        chip: 'select(Course)',
        title: 'The route asks SQLAlchemy for the rows',
        wire: '@app.get("/courses")\nasync def list_courses(session):\n    result = await session.execute(select(Course))',
        effect: 'FastAPI matches GET /courses to a route function. The function builds a query with SQLAlchemy.',
      },
      {
        kind: 'req',
        from: 'sqla',
        to: 'pg',
        d: SQLA_TO_DB,
        chip: 'SQL',
        title: 'SQLAlchemy sends SQL to the database',
        wire: 'SELECT id, title FROM courses;',
        effect: 'SQLAlchemy translates the Python query into SQL and sends it to PostgreSQL in the DB container.',
        also: ['tables'],
      },
      {
        kind: 'res',
        from: 'pg',
        to: 'sqla',
        d: DB_TO_SQLA,
        chip: 'rows',
        title: 'The database returns rows',
        wire: ' id | title\n----+-----------\n  1 | CSCI 338\n  2 | CSCI 363',
        effect: 'PostgreSQL runs the query against its tables and sends the matching rows back.',
        also: ['tables'],
      },
      {
        kind: 'int',
        from: 'sqla',
        to: 'routes',
        d: SQLA_TO_ROUTES,
        chip: 'objects → JSON',
        title: 'Rows become Python objects, then JSON',
        wire: '[Course(id=1, title="CSCI 338"), ...]\n  → response_model=list[CourseOut]',
        effect: 'SQLAlchemy maps each row to a Course object. FastAPI uses a Pydantic model to turn those objects into JSON.',
        also: ['pydantic'],
      },
      {
        kind: 'res',
        from: 'routes',
        to: 'app',
        d: RESPONSE_FROM_API,
        chip: '200 OK + JSON',
        title: 'FastAPI sends the response',
        wire: '200 OK\nContent-Type: application/json\n\n[{"id": 1, "title": "CSCI 338"}, ...]',
        effect: 'The JSON travels back to the browser and fetch resolves with it.',
      },
      {
        kind: 'int',
        from: 'app',
        to: 'dom',
        d: APP_TO_DOM,
        chip: 'setState',
        title: 'React updates the screen',
        wire: 'setCourses(data)   // state changed, so React re-renders',
        effect: 'Calling the state setter makes React re-render, and the courses appear on the page.',
      },
    ],
  },
  {
    id: 'write',
    tab: '3. Write data (POST)',
    intro:
      'A POST sends data to the API. It follows the same path as a GET, but the database step is an INSERT, and the data is validated first.',
    hops: [
      {
        kind: 'req',
        from: 'app',
        to: 'routes',
        d: REQUEST_TO_API,
        chip: 'POST /courses',
        title: 'React sends the new data',
        wire: 'POST /courses HTTP/1.1\nContent-Type: application/json\n\n{"title": "CSCI 400"}',
        effect: 'A form submit calls fetch with method POST and a JSON body. The request goes to the FastAPI container.',
      },
      {
        kind: 'int',
        from: 'routes',
        to: 'pydantic',
        d: 'M635,140 V170',
        chip: 'validate body',
        title: 'Pydantic validates the body',
        wire: 'class CourseIn(BaseModel):\n    title: str   # wrong or missing data → 422, nothing is saved',
        effect: 'FastAPI checks the JSON against a Pydantic model before your code runs. Bad data gets a 422 response and never reaches the database.',
      },
      {
        kind: 'int',
        from: 'pydantic',
        to: 'sqla',
        d: 'M635,230 V260',
        chip: 'Course object',
        title: 'The route asks SQLAlchemy to save it',
        wire: 'session.add(Course(title=body.title))\nawait session.commit()',
        effect: 'Your route function creates a Course object from the validated data and hands it to SQLAlchemy.',
        also: ['routes'],
      },
      {
        kind: 'req',
        from: 'sqla',
        to: 'pg',
        d: SQLA_TO_DB,
        chip: 'SQL',
        title: 'SQLAlchemy sends an INSERT',
        wire: "INSERT INTO courses (title) VALUES ('CSCI 400') RETURNING id;",
        effect: 'SQLAlchemy translates the object into an INSERT statement and sends it inside a transaction.',
        also: ['tables'],
      },
      {
        kind: 'res',
        from: 'pg',
        to: 'sqla',
        d: DB_TO_SQLA,
        chip: 'new id',
        title: 'The database stores the row',
        wire: ' id\n----\n  3\nCOMMIT',
        effect: 'PostgreSQL writes the row to its tables, commits the transaction, and returns the new id.',
        also: ['tables'],
      },
      {
        kind: 'int',
        from: 'sqla',
        to: 'routes',
        d: SQLA_TO_ROUTES,
        chip: 'saved object',
        title: 'SQLAlchemy hands back the saved object',
        wire: 'course.id   # 3, assigned by the database',
        effect: 'SQLAlchemy updates the Course object with the id the database assigned and returns it to the route.',
        also: ['pydantic'],
      },
      {
        kind: 'res',
        from: 'routes',
        to: 'app',
        d: RESPONSE_FROM_API,
        chip: '201 Created + JSON',
        title: 'FastAPI confirms',
        wire: '201 Created\nContent-Type: application/json\n\n{"id": 3, "title": "CSCI 400"}',
        effect: 'FastAPI replies 201 Created with the saved record as JSON.',
      },
      {
        kind: 'int',
        from: 'app',
        to: 'dom',
        d: APP_TO_DOM,
        chip: 'setState',
        title: 'React shows the new item',
        wire: 'setCourses([...courses, created])',
        effect: 'React adds the new record to its state and re-renders, so the new course appears without reloading the page.',
      },
    ],
  },
];
