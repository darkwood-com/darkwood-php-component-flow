var suggestions=document.getElementById("suggestions"),search=document.getElementById("search");search!==null&&document.addEventListener("keydown",inputFocus);function inputFocus(e){e.ctrlKey&&e.key==="/"&&(e.preventDefault(),search.focus()),e.key==="Escape"&&(search.blur(),suggestions.classList.add("d-none"))}document.addEventListener("click",function(e){var t=suggestions.contains(e.target);t||suggestions.classList.add("d-none")}),document.addEventListener("keydown",suggestionFocus);function suggestionFocus(e){const s=suggestions.querySelectorAll("a"),o=[...s],t=o.indexOf(document.activeElement),i=suggestions.classList.contains("d-none");let n=0;e.keyCode===38&&!i?(e.preventDefault(),n=t>0?t-1:0,s[n].focus()):e.keyCode===40&&!i&&(e.preventDefault(),n=t+1<o.length?t+1:t,s[n].focus())}(function(){var e=new FlexSearch.Document({tokenize:"forward",cache:100,document:{id:"id",store:["href","title","description"],index:["title","description","content"]}});e.add({id:0,href:"https://flow.darkwood.com/docs/getting-started/introduction/",title:"Introduction",description:"Introduction.",content:`<h1 id="darkwood-flow">Darkwood Flow</h1>
<p>Darkwood Flow composes jobs into asynchronous pipelines in PHP. Jobs pass data through the pipeline, while the driver handles execution and waiting. PHP 8.6 partial function application lets you bind arguments and use the resulting closures as jobs.</p>
<p>Start with <a href="../driver/">FiberDriver or PollDriver</a>, depending on how the pipeline needs to wait for I/O. For designing and running application workflows, see <a href="https://uniflow.io/">Uniflow</a>.</p>
<h2 id="installation">Installation</h2>
<p>Flow requires PHP <code>^8.6</code>. Install the library with <a href="https://getcomposer.org/">Composer</a>.</p>
<div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-bash" data-lang="bash"><span style="display:flex;"><span>composer require darkwood/flow
</span></span></code></pre></div><h2 id="usage">Usage</h2>
<p>A working script is available in the bundled <code>examples</code> directory</p>
<ul>
<li>Run Flow : <code>php examples/flow.php</code></li>
<li>Start Server : <code>php examples/server.php</code></li>
<li>Start Client(s) : <code>php examples/client.php</code></li>
</ul>
<p>The messaging example requires a configured transport. The two examples below
run locally without any service.</p>
<ul>
<li><code>php examples/flow-partial-application.php</code> chains native PHP closures.</li>
<li><code>php examples/flow-poll.php</code> demonstrates socket readiness, a timeout and a structured stream diagnostic.</li>
</ul>
<p>For development, the monorepo uses the locked Navi Nix shell. With Castor
available, <code>composer env -- --with-open-swoole</code> includes the real OpenSwoole
extension needed by the dev-only IDE helper. For a standalone checkout, set
<code>DARKWOOD_NAVI_ENV_DIR</code> to the absolute <code>tools/env</code> path of a pinned Navi
checkout. Library installation via Composer does not need Nix or Navi.</p>
<h2 id="upgrade-from-flow-81">Upgrade from Flow 8.1</h2>
<p>Keep <code>darkwood/flow: ^8.1.6</code> and its lockfile for PHP 8.5 deployments. Flow
<code>v8.1.6</code> is the latest published release compatible with PHP 8.5. The PHP 8.6
code is intended for a new major release.</p>
<p>Validate PHP and extension requirements on the target machine with
<code>composer check-platform-reqs</code>. Existing pipelines can keep their jobs and
drivers. When switching to <code>PollDriver</code>, confirm the underlying streams expose
pollable descriptors. Generator driver <code>tick()</code> intervals are measured in
seconds. If an aggregate replaces <code>darkwood/flow</code>, check that its PHP
constraint matches the included Flow version before publishing.</p>
<h2 id="build-a-pipeline-with-php-86">Build a pipeline with PHP 8.6</h2>
<div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-php" data-lang="php"><span style="display:flex;"><span><span style="color:#00f">use</span> Flow\\FlowFactory;
</span></span><span style="display:flex;"><span><span style="color:#00f">use</span> Flow\\Ip;
</span></span><span style="display:flex;"><span>
</span></span><span style="display:flex;"><span>$pipeline = (<span style="color:#00f">new</span> FlowFactory())-&gt;create(<span style="color:#00f">static</span> <span style="color:#00f">function</span> () {
</span></span><span style="display:flex;"><span>    <span style="color:#00f">yield</span> substr(?, offset: 1);
</span></span><span style="display:flex;"><span>    <span style="color:#00f">yield</span> strtoupper(...);
</span></span><span style="display:flex;"><span>    <span style="color:#00f">yield</span> <span style="color:#00f">static</span> <span style="color:#00f">function</span> (string $output): void {
</span></span><span style="display:flex;"><span>        <span style="color:#00f">echo</span> $output, PHP_EOL;
</span></span><span style="display:flex;"><span>    };
</span></span><span style="display:flex;"><span>});
</span></span><span style="display:flex;"><span>$pipeline(<span style="color:#00f">new</span> Ip(<span style="color:#009c00">&#39;flow&#39;</span>));
</span></span><span style="display:flex;"><span>$pipeline-&gt;await(); <span style="color:#f00;font-style:italic">// LOW
</span></span></span></code></pre></div><p>Each job receives one argument, the payload of the current <code>Ip</code>. Native PHP
partial applications accept positional and named placeholders and produce
closures with the signature PHP derives from the unbound arguments.</p>
<h2 id="documentation">Documentation</h2>
<p><a href="https://flow.darkwood.com/">https://flow.darkwood.com/</a></p>
<h2 id="license">License</h2>
<p><em>Flow</em> is released under the MIT License.</p>
`}).add({id:1,href:"https://flow.darkwood.com/docs/getting-started/job/",title:"Job",description:"Job.",content:`<h1 id="job">Job</h1>
<p>When using Flow, you can pass Closure or JobInterface, it&rsquo;s useful when you want to specialize your Job, that come with dependency injection.</p>
<h2 id="closurejob">ClosureJob</h2>
<p>ClosureJob simplifies job handling by allowing the use of closures or custom job classes, providing a versatile solution for managing jobs in your application.</p>
<h2 id="yjob">YJob</h2>
<p>The YJob class defines the Y combinator to recursively apply the job function, making it particularly useful in scenarios where you need to perform recursive tasks without explicitly writing recursive functions.</p>
<h2 id="lambdajob">LambdaJob</h2>
<p>The LambdaJob class provides a way to evaluate lambda calculus expressions in PHP. It implements the <code>Flow\\JobInterface</code> and allows you to:</p>
<ul>
<li>Parse and evaluate lambda expressions</li>
<li>Work with functional programming concepts directly in PHP</li>
<li>Transform lambda calculus notation into executable PHP code</li>
</ul>
<p>Example usage:</p>
<div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-php" data-lang="php"><span style="display:flex;"><span>&lt;?php
</span></span><span style="display:flex;"><span>
</span></span><span style="display:flex;"><span>$job = <span style="color:#00f">new</span> LambdaJob(<span style="color:#009c00">&#39;λx.x + 1&#39;</span>);
</span></span><span style="display:flex;"><span>$result = $job(5); <span style="color:#f00;font-style:italic">// Returns 6
</span></span></span><span style="display:flex;"><span>
</span></span><span style="display:flex;"><span><span style="color:#f00;font-style:italic">// Using with multiple parameters
</span></span></span><span style="display:flex;"><span>$job = <span style="color:#00f">new</span> LambdaJob(<span style="color:#009c00">&#39;λx.λy.x + y&#39;</span>);
</span></span><span style="display:flex;"><span>$result = $job(5)(3); <span style="color:#f00;font-style:italic">// Returns 8
</span></span></span></code></pre></div><p>The LambdaJob is particularly useful when you want to:</p>
<ul>
<li>Express mathematical functions in lambda calculus notation</li>
<li>Work with pure functions in a functional programming style</li>
<li>Create composable function transformations</li>
</ul>
<p>For more complex examples and detailed implementation, refer to the <a href="https://blog.darkwood.com/article/create-a-lambda-interpreter-in-php">Lambda Interpreter article</a>.</p>
<h2 id="make-your-own-job">Make your own Job</h2>
<p>You can make your custom Job by implementing <code>Flow\\JobInterface</code>.</p>
`}).add({id:2,href:"https://flow.darkwood.com/docs/getting-started/flow/",title:"Flow",description:"Flow.",content:`<h1 id="flow">Flow</h1>
<h2 id="flow-implementation">Flow implementation</h2>
<p>According to <a href="https://en.wikipedia.org/wiki/Monad_%28functional_programming%29">Wikipedia</a>, Monads is an abstract generic structure that get its usage in function composition. Monads can shortly considered as <code>Programming with effects</code>.</p>
<p>We consider <code>Flows</code> as a set of elements in our ensemble as a Monad implementation :</p>
<ul>
<li>By using <code>job</code> as basic function type within the <code>Flow</code>.</li>
<li>By using <code>fn</code> as a binary operation, <code>Flow</code> can be composed together with others <code>Flow</code> element.</li>
</ul>
<p>A <code>Flow</code> can process one or many <code>Ips</code> which has its application for asynchronous programming when mixing with <a href="drivers.md"><code>Drivers</code></a>.</p>
<h2 id="flow-1">Flow</h2>
<p>This is the standard Flow implementation that support asynchronous <code>Ip</code> processing.</p>
<h3 id="error-values">Error values</h3>
<p>Flow drivers historically convert exceptions raised by a job into a
<code>Flow\\Exception\\RuntimeException</code> <strong>value</strong>. When the step has an <code>errorJob</code>, it
receives that value. Without an <code>errorJob</code>, the value is pushed to the next step
as a normal result; <code>await()</code> does not automatically throw it. Consumers that
want exception-style job-error propagation must detect and handle the value
explicitly. Callback, listener and runtime failures remain infrastructure
exceptions. This behavior is preserved for backward compatibility.</p>
<h2 id="flowdecorator">FlowDecorator</h2>
<p>This is useful for implementing the <a href="https://en.wikipedia.org/wiki/Decorator_pattern">decorator design pattern</a>.</p>
<h2 id="transportflow">TransportFlow</h2>
<p>TransportFlow reads envelopes from a Symfony Messenger receiver, runs each one through the decorated flow, sends the result to a sender, then acknowledges it on the receiver. <code>pull($interval)</code> calls <code>get()</code> once per tick, so it reads the receiver&rsquo;s default batch size (one envelope for <code>InMemoryTransport</code> and Doctrine) every <code>$interval</code> seconds: at most one message per second with <code>pull(1)</code>, however fast the decorated flow is. <code>pull($interval, $batch)</code> reads on each tick until <code>$batch</code> envelopes are in flight (received, not yet acknowledged or rejected), which allows up to <code>$batch</code> messages per interval; it also bounds how many unacknowledged envelopes the process holds. An envelope still in flight is never emitted again, even if the receiver returns it again before it is acknowledged (as <code>InMemoryTransport</code> does).</p>
<p>If the worker process dies, the envelopes it held in flight come back only after the receiver&rsquo;s redelivery delay (<code>redeliver_timeout</code> for Doctrine, 3600 seconds by default) and are processed again; an envelope that was sent but not yet acknowledged reaches the sender a second time. A larger <code>$batch</code> therefore means more envelopes delayed and processed again after a crash: with Doctrine on SQLite, killing the worker during a job left 1 envelope to redo by default, 4 with <code>pull(1, 4)</code> and 12 with <code>pull(1, 12)</code>, none lost.</p>
<p>What happens to an envelope, measured with an instrumented transport (<code>dev-main</code>):</p>
<table>
	<thead>
			<tr>
					<th>Situation</th>
					<th>Result</th>
			</tr>
	</thead>
	<tbody>
			<tr>
					<td>Everything succeeds</td>
					<td>sent, then acked</td>
			</tr>
			<tr>
					<td><code>send()</code> throws an <code>Exception</code></td>
					<td>attempt rejection and report the failure. Delivery may have happened.</td>
			</tr>
			<tr>
					<td><code>send()</code> throws an <code>Error</code></td>
					<td>propagate without acknowledging or rejecting</td>
			</tr>
			<tr>
					<td><code>ack()</code> throws an <code>Exception</code></td>
					<td>attempt rejection after sending. The target may receive a duplicate.</td>
			</tr>
			<tr>
					<td>Rejection also fails</td>
					<td>report the rejection with the first failure as its cause</td>
			</tr>
			<tr>
					<td>Decorated step fails</td>
					<td>no acknowledgement or rejection by this stage</td>
			</tr>
	</tbody>
</table>
<p>These failure rules describe dev-main. Use <code>strict: true</code> to observe failures from <code>await()</code>, including a failed send followed by successful rejection. With a concrete Flow, an abandoned submission clears its own local tracking token. Third-party wrappers may lack terminal notifications. A local cleanup cannot settle a broker delivery. Rejection can discard a message and redelivery can repeat a side effect. Use a durable business key for idempotency.</p>
<h2 id="admission-on-dev-main">Admission on dev-main</h2>
<p>Max and Burst account for submissions, including concurrent uses of the same Ip. A reservation belongs to one admission. Interrupted pulls and abandoned starts release it, as does completion even if a POP listener stops propagation. Do not rely on wrapper object identity, issue manual POPs or assume rollback requeues an input. Record failures before explicitly retrying. Linear uses no capacity counter. Run the admission tests with the Fiber driver and repeat the seventh input on the same instance when adapting a driver.</p>
<h2 id="yflow">YFlow</h2>
<p>YFlow use YCombinator to provide recursion.</p>
<h2 id="lambdaflow">LambdaFlow</h2>
<p>LambdaFlow provides a simple way to create flows using lambda functions or closures. This allows for quick, inline flow definitions without creating separate flow classes.</p>
<h2 id="make-your-own-flow">Make your own Flow</h2>
<p>You can make your custom Flow by implementing <code>Flow\\FlowInterface</code>.</p>
`}).add({id:3,href:"https://flow.darkwood.com/docs/getting-started/driver/",title:"Driver",description:"Driver.",content:`<h1 id="driver">Driver</h1>
<p>Flow embark multiple drivers.</p>
<h2 id="coroutine">Coroutine</h2>
<p>Drivers are useful to essentially provide asynchronous programming by using <a href="https://en.wikipedia.org/wiki/Coroutine">coroutines</a>.
Thus, this can be implemented in severals ways in most popular programming languages.</p>
<p>Coroutine are very similar to <a href="https://en.wikipedia.org/wiki/Thread_%28computing%29">threads</a> and provide concurrency but not parallelism.
Advantage of using coroutine :</p>
<ul>
<li>this can be a preferred usage to thread for <a href="https://en.wikipedia.org/wiki/Real-time_computing#Hard">hard-realtime</a> context.</li>
<li>there is no need for synchronisation primitives such as mutexes, semaphore.</li>
<li>it reduces the usage of system lock for sharing resources.</li>
</ul>
<h2 id="amp-driver">Amp Driver</h2>
<p>To use Amp Driver, you have to require the library with composer</p>
<div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-bash" data-lang="bash"><span style="display:flex;"><span>composer require amphp/amp
</span></span></code></pre></div><p>More documentation can be found <a href="https://amphp.org">https://amphp.org</a></p>
<h2 id="fiber-driver">Fiber Driver</h2>
<p>More documentation can be found <a href="https://www.php.net/manual/fr/language.fibers.php">https://www.php.net/manual/fr/language.fibers.php</a></p>
<h2 id="reactphp-driver">ReactPHP Driver</h2>
<p>To use ReactPHP Driver, you have to require the library with composer</p>
<div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-bash" data-lang="bash"><span style="display:flex;"><span>composer require react/async
</span></span></code></pre></div><p>More documentation can be found <a href="https://reactphp.org">https://reactphp.org</a></p>
<h2 id="spatie-driver">Spatie Driver</h2>
<p>To use Spatie Driver, you have to require the library with composer</p>
<div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-bash" data-lang="bash"><span style="display:flex;"><span>composer require spatie/async
</span></span></code></pre></div><p>More documentation can be found <a href="https://github.com/spatie/async">https://github.com/spatie/async</a></p>
<h2 id="swoole-driver">Swoole Driver</h2>
<p>Enable OpenSwoole in the Navi development shell via
<code>composer env -- --with-open-swoole</code> when Castor is already available.
This driver requires the extension at runtime.</p>
<p>More documentation can be found <a href="https://openswoole.com">https://openswoole.com</a></p>
<h2 id="parallel-driver">Parallel Driver</h2>
<p>To use Parallel Driver, you have to require the library with PECL</p>
<div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-bash" data-lang="bash"><span style="display:flex;"><span>pecl install parallel
</span></span></code></pre></div><p>More documentation can be found <a href="https://www.php.net/manual/en/book.parallel.php">https://www.php.net/manual/en/book.parallel.php</a></p>
<h2 id="streamselect-driver">StreamSelect Driver</h2>
<p>Native PHP Streams driver: cooperative <strong>Generators</strong> + <code>stream_select()</code>.</p>
<p>Jobs that need overlapping I/O must be Generators and <strong>yield</strong> wait tokens (Fibers are not used):</p>
<div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-php" data-lang="php"><span style="display:flex;"><span><span style="color:#00f">use</span> Flow\\Driver\\StreamSelectDriver;
</span></span><span style="display:flex;"><span>
</span></span><span style="display:flex;"><span>$driver = <span style="color:#00f">new</span> StreamSelectDriver();
</span></span><span style="display:flex;"><span>
</span></span><span style="display:flex;"><span><span style="color:#f00;font-style:italic">// Inside a Generator job:
</span></span></span><span style="display:flex;"><span>$ready = (<span style="color:#00f">yield</span> $driver-&gt;waitReadable($stream, timeoutSeconds: 5.0));
</span></span><span style="display:flex;"><span>$ready = (<span style="color:#00f">yield</span> $driver-&gt;waitWritable($stream, timeoutSeconds: 5.0));
</span></span><span style="display:flex;"><span><span style="color:#00f">yield</span> $driver-&gt;waitDelay(0.05);
</span></span></code></pre></div><p><code>stream_set_blocking()</code> + <code>stream_select()</code> are the long-standing PHP async I/O primitives. The Driver only multiplexes readiness — HTTP, hashing, and persistence stay in Jobs. Pair with <code>MaxIpStrategy($n)</code> so at most <code>$n</code> IPs (and their stream waits) are in flight at a stage.</p>
<h2 id="poll-driver">Poll Driver</h2>
<p><code>Flow\\Driver\\PollDriver</code> uses PHP 8.6&rsquo;s <a href="https://www.php.net/releases/8.6/en.php">native polling API</a>.
Replace <code>new StreamSelectDriver()</code> with <code>new PollDriver()</code> for jobs using the
wait tokens above on supported descriptors, such as local stream sockets. PHP
selects the backend by default, or callers can pass an <code>Io\\Poll\\Backend</code>.</p>
<ul>
<li><code>true</code> reports readiness. A readable stream may be at EOF.</li>
<li><code>false</code> reports a wait timeout. Public timeouts remain in seconds, and
<code>null</code> means no deadline. The driver hands PHP a <code>Time\\Duration</code> for bounded waits.</li>
<li><code>tick()</code> schedules callbacks at positive, finite intervals in seconds,
including fractions, and returns a cancellation callback.</li>
<li>Registration and polling failures propagate from <code>await()</code>. A failed polling
batch releases the affected IPs. Scheduler interruption retries the wait against
the original deadline.</li>
<li>The poll context releases registrations before jobs resume. The caller
owns the underlying streams and closes them, typically in <code>finally</code>.</li>
<li>For a memory stream or a wrapper without an OS descriptor, check backend
support before switching from another driver.</li>
</ul>
<p>PHP&rsquo;s buffered bytes are considered for read readiness. <code>FiberDriver</code> remains
the default. The ReactPHP, AMPHP, OpenSwoole, Parallel and TrueAsync drivers
still serve their existing execution models.</p>
<h3 id="structured-stream-errors">Structured stream errors</h3>
<p>Configure streams you own with <code>StreamErrorMode::Exception</code> to inspect
<code>StreamException::getErrors()</code> and the <code>StreamErrorCode</code> enum in job code.
A job exception remains a Flow job-error value with the original exception
available through <code>getPrevious()</code>. Driver and listener failures still
propagate from <code>await()</code>. For an unsupported descriptor, the native poller
can throw <code>Io\\Poll\\InvalidHandleException</code> while PHP records
<code>StreamErrorCode::CastNotSupported</code> when the stream context enables
<code>StreamErrorStore::All</code>. Read <code>stream_last_errors()</code> immediately after the
failure. Flow leaves the caller&rsquo;s stream contexts and error settings intact.</p>
<p>Run <code>php examples/flow-poll.php</code> for local sockets, timeout and structured error
handling.</p>
<h2 id="trueasync-driver">TrueAsync Driver</h2>
<p>Experimental driver backed by the <a href="https://github.com/true-async/php-async">TrueAsync</a> <code>ext-async</code> extension. <code>FiberDriver</code> remains the default.</p>
<p>Requires a custom PHP 8.6+ build with the extension enabled. Composer suggests it as an optional dependency:</p>
<div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-bash" data-lang="bash"><span style="display:flex;"><span><span style="color:#f00;font-style:italic"># ext-async is not installable via Composer — build PHP with the TrueAsync fork</span>
</span></span><span style="display:flex;"><span><span style="color:#f00;font-style:italic"># See https://true-async.github.io/download.html</span>
</span></span></code></pre></div><p>Check availability before instantiating the driver:</p>
<div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-php" data-lang="php"><span style="display:flex;"><span><span style="color:#00f">use</span> Flow\\Driver\\TrueAsyncDriver;
</span></span><span style="display:flex;"><span>
</span></span><span style="display:flex;"><span><span style="color:#00f">if</span> (TrueAsyncDriver::isSupported()) {
</span></span><span style="display:flex;"><span>    $driver = <span style="color:#00f">new</span> TrueAsyncDriver();
</span></span><span style="display:flex;"><span>}
</span></span></code></pre></div><p>Usage:</p>
<div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-php" data-lang="php"><span style="display:flex;"><span><span style="color:#00f">use</span> Flow\\Driver\\TrueAsyncDriver;
</span></span><span style="display:flex;"><span><span style="color:#00f">use</span> Flow\\Flow\\Flow;
</span></span><span style="display:flex;"><span><span style="color:#00f">use</span> Flow\\Ip;
</span></span><span style="display:flex;"><span>
</span></span><span style="display:flex;"><span>$flow = (<span style="color:#00f">new</span> Flow(
</span></span><span style="display:flex;"><span>    job: fn (int $n) =&gt; $n * 2,
</span></span><span style="display:flex;"><span>    driver: <span style="color:#00f">new</span> TrueAsyncDriver(),
</span></span><span style="display:flex;"><span>))-&gt;fn(fn (int $n) =&gt; $n + 1);
</span></span><span style="display:flex;"><span>
</span></span><span style="display:flex;"><span>$flow(<span style="color:#00f">new</span> Ip(21));
</span></span><span style="display:flex;"><span>$flow-&gt;await();
</span></span></code></pre></div><p>Do not mix <code>TrueAsyncDriver</code> with <code>FiberDriver</code> in the same process — TrueAsync blocks userland <code>Fiber</code> while active.</p>
<p>A working example is available: <code>php examples/flow-true-async.php</code></p>
<p>More documentation can be found <a href="https://true-async.github.io">https://true-async.github.io</a></p>
<h2 id="make-your-custom-driver">Make your custom driver</h2>
<p>You can make your custom driver by implementing <code>Flow\\DriverInterface</code></p>
`}).add({id:4,href:"https://flow.darkwood.com/docs/getting-started/async-handler/",title:"Async Handler",description:"Async Handler.",content:`<h1 id="async-handler">Async Handler</h1>
<p>When processing Flow at async step, you can choose a handler that will process asynchronously the Ip.</p>
<h2 id="asynchandler">AsyncHandler</h2>
<p>This is the default one. Ip is async processed immediately.</p>
<h2 id="batchasynchandler">BatchAsyncHandler</h2>
<p>This async process Ip as batch capability : the handler will wait for a certain amount of async messages ($batchSize) to be processed before pushing them.</p>
<h2 id="deferasynchandler">DeferAsyncHandler</h2>
<p>This async process Ip to offer defer capability : the handler will pass [$data, $defer] as entry for the job. In that case, the job can fine control the async process. $defer is a callable that embark two callbacks</p>
<ul>
<li>an complete callback to store result</li>
<li>an async callback to go to the next async call.</li>
</ul>
<h2 id="make-your-async-handler">Make your Async Handler</h2>
<p>You can make your custom Ip strategy by implementing <code>Flow\\AsyncHandlerInterface</code></p>
`}).add({id:5,href:"https://flow.darkwood.com/docs/getting-started/ip-strategy/",title:"Ip Strategy",description:"Ip Strategy.",content:`<h1 id="ip-strategy">Ip Strategy</h1>
<p>When processing Flow with one or multiple Ips, you can choose a strategy that will sequence the order of processing Ip.</p>
<h2 id="linearipstrategy">LinearIpStrategy</h2>
<p>This process Ip by order : first in, first out.</p>
<h2 id="stackipstrategy">StackIpStrategy</h2>
<p>This process Ip as a stack order : push ip to the top of the stack, then order ip retrieval from the top stack to bottom.</p>
<h2 id="maxipstrategy">MaxIpStrategy</h2>
<p>This process Ip as soon less Ip are currently process than the current max.<br>
You can embed it by a custom strategy with is <code>LinearIpStrategy</code> by default.</p>
<h2 id="make-your-ip-strategy">Make your Ip Strategy</h2>
<p>You can make your custom Ip strategy by implementing <code>Flow\\IpStrategyInterface</code></p>
`}).add({id:6,href:"https://flow.darkwood.com/docs/getting-started/preparing-jobs/",title:"Preparing jobs and bounding reads",description:"Check a trusted job plan, control external effects and limit transport reads.",content:`<h2 id="from-a-plan-to-a-running-pipeline">From a plan to a running pipeline</h2>
<p>These examples require the development checkout with JobCatalogue. They are unavailable in v8.2.2. Run <code>php examples/job-catalogue.php</code> from the package root. The program prints <code>even</code> then <code>odd</code>.</p>
<p>Register unary closures in trusted PHP. You can pass a first-class callable such as <code>$service-&gt;normalize(...)</code> and supply a name explicitly or apply <code>#[AsJob('clean')]</code> to the method. Bind service dependencies in PHP. Only the names and optional positive integer capacities belong in each step.</p>
<div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-json" data-lang="json"><span style="display:flex;"><span>{&#34;version&#34;:1,&#34;steps&#34;:[{&#34;job&#34;:<span style="color:#009c00">&#34;clean&#34;</span>},{&#34;job&#34;:<span style="color:#009c00">&#34;length&#34;</span>,&#34;capacity&#34;:2},{&#34;job&#34;:<span style="color:#009c00">&#34;even&#34;</span>},{&#34;job&#34;:<span style="color:#009c00">&#34;display&#34;</span>}]}
</span></span></code></pre></div><p>Decode JSON into associative arrays with JSON_THROW_ON_ERROR. Bound the document size, step count and maximum capacity in the host. Call <code>$jobs-&gt;check($plan['steps'])</code> to see errors, unchecked links and declared effects. A malformed record or unknown name throws InvalidArgumentException. Nullable, mixed, union and intersection types can leave a link unchecked. Reject unchecked links in the application if proof is required. Validate actual inputs separately. The shared checker also powers <code>examples/flow-check.php</code>.</p>
<p><code>$jobs-&gt;prepare($plan, ['console'])</code> refuses incompatible links and denied effects before invoking jobs. It returns a strict pipeline. Use the optional third argument for a configured FlowFactory. Always call await() before reuse. Reflection runs during setup. A declaration cannot enforce what a PHP closure actually does. Never register arbitrary commands or accept an allow list from the plan. Use injected fakes for a dry run.</p>
<h2 id="a-bounded-receiver">A bounded receiver</h2>
<p>For a concrete Flow, each delivery occupies one local slot, with or without a remote ID. An ID suppresses simultaneous duplicates within this adapter. Use one active subscription per receiver. Choose a positive batch in <code>pull(1, 3)</code> to bound local admissions. Without a batch the historical one-response mode remains unbounded. Stage limits control execution independently.</p>
<p>A receiver may return an eager array larger than requested. The adapter holds at most one unfinished response and resumes it before asking for another. Its size and broker visibility timeout remain transport concerns. Lazy responses advance only when credit is available. Cancel the subscription to stop reading and await accepted work. Resume the same adapter to drain a suspended response. For shutdown, configure broker recovery of unacknowledged messages. In-memory buffers do not survive process loss.</p>
<p>The concrete flow releases the local receipt even on an upstream failure. A custom FlowInterface has no equivalent completion hook. Use the concrete implementation when upstream stages may fail. An observer can throw after PUSH has already inserted the input. Drain the queue before deciding whether to retry. An exception alone does not establish refusal.</p>
<p>Delivery sends before acknowledgement. Exceptions during send or acknowledgement can result in rejection. Rejection semantics depend on the receiver. A send may already have succeeded when the acknowledgement fails. Use idempotent downstream operations. Flow cannot guarantee exactly-once remote delivery.</p>
<h2 id="external-processes">External processes</h2>
<p>ProcessJob checks the process and pipe functions on first use. A restricted PHP deployment can use other jobs. A failed operation closes its worker without replay and a later call can start a fresh process. Explicit close ends the job. A secondary shutdown exception is logged separately from the original failure. Set a deadline and use a trusted command.</p>
`}).add({id:7,href:"https://flow.darkwood.com/docs/getting-started/examples/",title:"Examples",description:"Practical examples of Flow usage with Y-combinator and asynchronous processing.",content:`<h1 id="examples">Examples</h1>
<p>This section provides practical examples demonstrating Flow&rsquo;s capabilities with Y-combinator and asynchronous processing.</p>
<h2 id="http-chunk-processing-with-flow-and-y-combinator">HTTP Chunk Processing with Flow and Y-Combinator</h2>
<p>This example demonstrates how to adapt the AsyncDecoratorTrait POC to use Flow with Y-combinator and asynchronous processing.</p>
<h3 id="overview">Overview</h3>
<p>The original <a href="https://github.com/alli83/AsyncDecoratorTrait_use_case">AsyncDecoratorTrait POC</a> from SymfonyLive Paris 2023 demonstrates how to:</p>
<ul>
<li>Make HTTP requests and process chunks as they arrive</li>
<li>Handle 404 errors with retry logic</li>
<li>Make additional HTTP requests for each item in the main response</li>
<li>Merge additional data into the main response stream</li>
<li>Control concurrency</li>
</ul>
<p>This Flow adaptation achieves the same goals using:</p>
<ul>
<li><strong>Flow&rsquo;s functional programming approach</strong></li>
<li><strong>Y-combinator for recursive processing</strong></li>
<li><strong>Asynchronous processing with multiple drivers</strong></li>
<li><strong>Clean data flow between jobs</strong></li>
</ul>
<h3 id="architecture">Architecture</h3>
<h4 id="data-models">Data Models</h4>
<div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-php" data-lang="php"><span style="display:flex;"><span><span style="color:#f00;font-style:italic">// HTTP Request Data
</span></span></span><span style="display:flex;"><span><span style="color:#00f">class</span> <span style="color:#007575">HttpRequestData</span> {
</span></span><span style="display:flex;"><span>    <span style="color:#00f">public</span> <span style="color:#00f">function</span> <span style="color:#c34e00">__construct</span>(
</span></span><span style="display:flex;"><span>        <span style="color:#00f">public</span> int $id,
</span></span><span style="display:flex;"><span>        <span style="color:#00f">public</span> string $url,
</span></span><span style="display:flex;"><span>        <span style="color:#00f">public</span> <span style="color:#00f">array</span> $options = [],
</span></span><span style="display:flex;"><span>        <span style="color:#00f">public</span> ?string $method = <span style="color:#009c00">&#39;GET&#39;</span>
</span></span><span style="display:flex;"><span>    ) {}
</span></span><span style="display:flex;"><span>}
</span></span><span style="display:flex;"><span>
</span></span><span style="display:flex;"><span><span style="color:#f00;font-style:italic">// HTTP Response Data
</span></span></span><span style="display:flex;"><span><span style="color:#00f">class</span> <span style="color:#007575">HttpResponseData</span> {
</span></span><span style="display:flex;"><span>    <span style="color:#00f">public</span> <span style="color:#00f">function</span> <span style="color:#c34e00">__construct</span>(
</span></span><span style="display:flex;"><span>        <span style="color:#00f">public</span> int $id,
</span></span><span style="display:flex;"><span>        <span style="color:#00f">public</span> string $content,
</span></span><span style="display:flex;"><span>        <span style="color:#00f">public</span> int $statusCode,
</span></span><span style="display:flex;"><span>        <span style="color:#00f">public</span> <span style="color:#00f">array</span> $headers = [],
</span></span><span style="display:flex;"><span>        <span style="color:#00f">public</span> ?<span style="color:#00f">array</span> $parsedData = <span style="color:#00f">null</span>
</span></span><span style="display:flex;"><span>    ) {}
</span></span><span style="display:flex;"><span>}
</span></span><span style="display:flex;"><span>
</span></span><span style="display:flex;"><span><span style="color:#f00;font-style:italic">// Chunk Data (carries data through the flow)
</span></span></span><span style="display:flex;"><span><span style="color:#00f">class</span> <span style="color:#007575">ChunkData</span> {
</span></span><span style="display:flex;"><span>    <span style="color:#00f">public</span> <span style="color:#00f">function</span> <span style="color:#c34e00">__construct</span>(
</span></span><span style="display:flex;"><span>        <span style="color:#00f">public</span> int $id,
</span></span><span style="display:flex;"><span>        <span style="color:#00f">public</span> string $content,
</span></span><span style="display:flex;"><span>        <span style="color:#00f">public</span> bool $isFirst = <span style="color:#00f">false</span>,
</span></span><span style="display:flex;"><span>        <span style="color:#00f">public</span> bool $isLast = <span style="color:#00f">false</span>,
</span></span><span style="display:flex;"><span>        <span style="color:#00f">public</span> mixed $additionalRequests = <span style="color:#00f">null</span>
</span></span><span style="display:flex;"><span>    ) {}
</span></span><span style="display:flex;"><span>}
</span></span><span style="display:flex;"><span>
</span></span><span style="display:flex;"><span><span style="color:#f00;font-style:italic">// Final User Data
</span></span></span><span style="display:flex;"><span><span style="color:#00f">class</span> <span style="color:#007575">UserData</span> {
</span></span><span style="display:flex;"><span>    <span style="color:#00f">public</span> <span style="color:#00f">function</span> <span style="color:#c34e00">__construct</span>(
</span></span><span style="display:flex;"><span>        <span style="color:#00f">public</span> int $id,
</span></span><span style="display:flex;"><span>        <span style="color:#00f">public</span> string $name,
</span></span><span style="display:flex;"><span>        <span style="color:#00f">public</span> string $email,
</span></span><span style="display:flex;"><span>        <span style="color:#00f">public</span> ?<span style="color:#00f">array</span> $availabilities = <span style="color:#00f">null</span>,
</span></span><span style="display:flex;"><span>        <span style="color:#00f">public</span> ?<span style="color:#00f">array</span> $posts = <span style="color:#00f">null</span>
</span></span><span style="display:flex;"><span>    ) {}
</span></span><span style="display:flex;"><span>}
</span></span></code></pre></div><h4 id="flow-jobs">Flow Jobs</h4>
<ol>
<li><strong>HTTP Request Job</strong>: Makes the initial HTTP request</li>
<li><strong>Parse Response Job</strong>: Parses the response and handles 404 errors</li>
<li><strong>Process Chunks Job</strong>: Uses Y-combinator to recursively process chunks</li>
<li><strong>Make Additional Requests Job</strong>: Makes additional HTTP requests using Y-combinator</li>
<li><strong>Merge Data Job</strong>: Merges additional data with main response</li>
<li><strong>Finalize Job</strong>: Outputs the final results</li>
</ol>
<h4 id="y-combinator-usage">Y-Combinator Usage</h4>
<p>The Y-combinator is used in two key places:</p>
<ol>
<li><strong>Chunk Processing</strong>: Recursively processes chunks and prepares additional requests</li>
<li><strong>Additional Requests</strong>: Recursively makes additional HTTP requests</li>
</ol>
<div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-php" data-lang="php"><span style="display:flex;"><span><span style="color:#f00;font-style:italic">// Y-combinator wrapper
</span></span></span><span style="display:flex;"><span>$Ywrap = <span style="color:#00f">static</span> <span style="color:#00f">function</span> (callable $func, callable $wrapperFunc): JobInterface {
</span></span><span style="display:flex;"><span>    $wrappedFunc = <span style="color:#00f">static</span> fn ($recurse) =&gt; $wrapperFunc(<span style="color:#00f">static</span> fn (...$args) =&gt; $func($recurse)(...$args));
</span></span><span style="display:flex;"><span>    <span style="color:#00f">return</span> <span style="color:#00f">new</span> YJob($wrappedFunc);
</span></span><span style="display:flex;"><span>};
</span></span><span style="display:flex;"><span>
</span></span><span style="display:flex;"><span><span style="color:#f00;font-style:italic">// Usage in Flow
</span></span></span><span style="display:flex;"><span><span style="color:#00f">yield</span> <span style="color:#00f">new</span> YFlow($processChunksRecursively);
</span></span><span style="display:flex;"><span><span style="color:#00f">yield</span> [$makeAdditionalRequestsAsync];
</span></span></code></pre></div><h3 id="key-features">Key Features</h3>
<h4 id="1-asynchronous-processing">1. Asynchronous Processing</h4>
<ul>
<li>Uses Flow&rsquo;s async drivers (AmpDriver, ReactDriver)</li>
<li>Processes multiple requests concurrently</li>
<li>Handles delays and timeouts gracefully</li>
</ul>
<h4 id="2-error-handling">2. Error Handling</h4>
<ul>
<li>Handles 404 errors with automatic retry</li>
<li>Graceful fallback to alternative URLs</li>
<li>Continues processing even if some requests fail</li>
</ul>
<h4 id="3-data-flow">3. Data Flow</h4>
<ul>
<li>Clean data transformation through the flow</li>
<li>Type-safe data models</li>
<li>Immutable data structures</li>
</ul>
<h4 id="4-concurrency-control">4. Concurrency Control</h4>
<ul>
<li>Processes multiple users concurrently</li>
<li>Makes additional requests in parallel</li>
<li>Efficient resource utilization</li>
</ul>
<h3 id="usage">Usage</h3>
<div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-bash" data-lang="bash"><span style="display:flex;"><span>php examples/httpchunkflow.php
</span></span></code></pre></div><h3 id="comparison-with-asyncdecoratortrait">Comparison with AsyncDecoratorTrait</h3>
<table>
	<thead>
			<tr>
					<th>Feature</th>
					<th>AsyncDecoratorTrait</th>
					<th>Flow + Y-Combinator</th>
			</tr>
	</thead>
	<tbody>
			<tr>
					<td><strong>Approach</strong></td>
					<td>Imperative, callback-based</td>
					<td>Functional, flow-based</td>
			</tr>
			<tr>
					<td><strong>Recursion</strong></td>
					<td>Manual loop management</td>
					<td>Y-combinator</td>
			</tr>
			<tr>
					<td><strong>Async</strong></td>
					<td>Symfony HttpClient</td>
					<td>Flow drivers</td>
			</tr>
			<tr>
					<td><strong>Data Flow</strong></td>
					<td>Mutable state</td>
					<td>Immutable data models</td>
			</tr>
			<tr>
					<td><strong>Error Handling</strong></td>
					<td>Try-catch blocks</td>
					<td>Flow error jobs</td>
			</tr>
			<tr>
					<td><strong>Concurrency</strong></td>
					<td>Manual management</td>
					<td>Built-in Flow support</td>
			</tr>
			<tr>
					<td><strong>Testing</strong></td>
					<td>Complex setup</td>
					<td>Simple data flow testing</td>
			</tr>
	</tbody>
</table>
<h3 id="benefits-of-flow-adaptation">Benefits of Flow Adaptation</h3>
<ol>
<li><strong>Functional Programming</strong>: Clean, composable functions</li>
<li><strong>Y-Combinator</strong>: Elegant recursive processing</li>
<li><strong>Type Safety</strong>: Strong typing with data models</li>
<li><strong>Async by Design</strong>: Built-in asynchronous processing</li>
<li><strong>Testability</strong>: Easy to test individual jobs</li>
<li><strong>Maintainability</strong>: Clear separation of concerns</li>
<li><strong>Extensibility</strong>: Easy to add new processing steps</li>
</ol>
<h3 id="example-output">Example Output</h3>
<div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-fallback" data-lang="fallback"><span style="display:flex;"><span>Using Flow\\Driver\\AmpDriver driver
</span></span><span style="display:flex;"><span>Starting HTTP chunk processing with Flow and Y-combinator...
</span></span><span style="display:flex;"><span>
</span></span><span style="display:flex;"><span>*. #1 - Making HTTP request to https://jsonplaceholder.typicode.com/users
</span></span><span style="display:flex;"><span>*. #2 - Making HTTP request to https://jsonplaceholder.typicode.com/users/404
</span></span><span style="display:flex;"><span>*. #3 - Making HTTP request to https://jsonplaceholder.typicode.com/users
</span></span><span style="display:flex;"><span>*. #1 - HTTP request completed with status 200 (took 1.0 seconds)
</span></span><span style="display:flex;"><span>.* #1 - Parsing HTTP response
</span></span><span style="display:flex;"><span>..* #1 - Processing chunks with Y-combinator
</span></span><span style="display:flex;"><span>...* #101 - Making additional request to https://jsonplaceholder.typicode.com/users/1/todos
</span></span><span style="display:flex;"><span>...* #1101 - Making additional request to https://jsonplaceholder.typicode.com/users/1/posts
</span></span><span style="display:flex;"><span>....* Merging additional data with main response
</span></span><span style="display:flex;"><span>.....* Finalizing results
</span></span><span style="display:flex;"><span>User #1: John Doe (john@example.com)
</span></span><span style="display:flex;"><span>  - Todos: 3 items
</span></span><span style="display:flex;"><span>  - Posts: 2 items
</span></span><span style="display:flex;"><span>    Todo examples: Todo 1, Todo 2, Todo 3
</span></span><span style="display:flex;"><span>    Post examples: Post 1, Post 2
</span></span><span style="display:flex;"><span>Processing completed successfully!
</span></span></code></pre></div><h3 id="conclusion">Conclusion</h3>
<p>This Flow adaptation demonstrates how to:</p>
<ul>
<li>Convert imperative, callback-based code to functional, flow-based code</li>
<li>Use Y-combinator for elegant recursive processing</li>
<li>Leverage Flow&rsquo;s asynchronous capabilities</li>
<li>Maintain the same functionality while improving code quality and maintainability</li>
</ul>
<p>The result is a more elegant, testable, and maintainable solution that achieves the same goals as the original AsyncDecoratorTrait POC.</p>
<h2 id="comparison-demo">Comparison Demo</h2>
<p>A simple demonstration comparing the AsyncDecoratorTrait approach with Flow + Y-Combinator:</p>
<div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-bash" data-lang="bash"><span style="display:flex;"><span>php examples/comparison_demo.php
</span></span></code></pre></div><p>This demo shows the key differences between the two approaches and highlights the benefits of using Flow for functional programming and asynchronous processing.</p>
`}).add({id:8,href:"https://flow.darkwood.com/docs/getting-started/resources/",title:"Resources",description:"Resources.",content:`<h1 id="more-information-about-the-code">More information about the code</h1>
<p>Article of this project : <a href="https://blog.darkwood.com/article/php-railway-flow-based-programming">https://blog.darkwood.com/article/php-railway-flow-based-programming</a><br>
Slides of this project : <a href="https://speakerdeck.com/matyo91/php-railway-flow-based-programming">https://speakerdeck.com/matyo91/php-railway-flow-based-programming</a><br>
Video of this project : <a href="https://www.youtube.com/watch?v=mxxdhGsaIjY">https://www.youtube.com/watch?v=mxxdhGsaIjY</a></p>
<h2 id="railway-flow-based-programming-with-elixir-from-anton-mishchuk">Railway Flow Based Programming with Elixir from <a href="https://x.com/anton_mishchuk">Anton Mishchuk</a></h2>
<ul>
<li>Presentation in an article : <a href="https://anton-mishchuk.medium.com/railway-flow-based-programming-with-flowex-ef04fd338e41">https://anton-mishchuk.medium.com/railway-flow-based-programming-with-flowex-ef04fd338e41</a></li>
<li>Presentation with video : <a href="https://www.youtube.com/watch?v=TLvbP8bt2HA">https://www.youtube.com/watch?v=TLvbP8bt2HA</a></li>
<li>Advanced implementation with multiple programming languages : <a href="https://medium.com/@anton.mishchuk/multi-language-flowex-components-fdda11d34744">https://medium.com/@anton.mishchuk/multi-language-flowex-components-fdda11d34744</a></li>
<li>Presentation in an article : <a href="https://fr.slideshare.net/AntonMishchuk/multilanguage-fbp-with-flowex">https://fr.slideshare.net/AntonMishchuk/multilanguage-fbp-with-flowex</a></li>
<li>Implementation in Elixir : <a href="https://github.com/antonmi/flowex">https://github.com/antonmi/flowex</a></li>
<li>Implementation in Elixir with multiple programming languages : <a href="https://github.com/antonmi/multi_flowex">https://github.com/antonmi/multi_flowex</a></li>
</ul>
<h2 id="flow-based-programming-from-j-paul-rodker-morrison">Flow Based Programming from <a href="https://jpaulm.github.io">J. Paul Rodker Morrison</a></h2>
<ul>
<li>concept : <a href="https://jpaulm.github.io/fbp">https://jpaulm.github.io/fbp</a></li>
<li>Implementation in javascript from <a href="https://github.com/bergie">Henri Bergius</a> : <a href="https://noflojs.org">https://noflojs.org</a></li>
<li>Implementation in PHP from <a href="https://github.com/bergie">Henri Bergius</a> : <a href="https://github.com/phpflo/phpflo">https://github.com/phpflo/phpflo</a></li>
</ul>
<h2 id="railway-oriented-programming">Railway Oriented Programming</h2>
<ul>
<li>Presentation from <a href="https://x.com/rrramiro">Ramiro Sarmiento</a> : <a href="https://www.youtube.com/watch?v=RNTo7Y2wMyI">https://www.youtube.com/watch?v=RNTo7Y2wMyI</a></li>
<li>Presentation from <a href="https://fr.slideshare.net/scottwlaschin">Scott Wlaschin</a> : <a href="https://fr.slideshare.net/ScottWlaschin/railway-oriented-programming">https://fr.slideshare.net/ScottWlaschin/railway-oriented-programming</a></li>
<li>Railway Oriented Programming: C# Edition - Tama Waddell : <a href="https://www.youtube.com/watch?v=45yk2nuRjj8">https://www.youtube.com/watch?v=45yk2nuRjj8</a></li>
<li>Implementation in PHP from <a href="https://github.com/turanct">Turanct</a> : <a href="https://github.com/turanct/railway">https://github.com/turanct/railway</a></li>
<li>Implementation in PHP from <a href="https://github.com/monsieurluge">Monsieur Luge</a> : <a href="https://github.com/monsieurluge/result">https://github.com/monsieurluge/result</a></li>
</ul>
<h2 id="coroutines-in-php">Coroutines in PHP</h2>
<ul>
<li><a href="https://github.com/nikic">Nikita Popov</a> talk about Coroutines in PHP : <a href="https://nikic.github.io/2012/12/22/Cooperative-multitasking-using-coroutines-in-PHP.html">https://nikic.github.io/2012/12/22/Cooperative-multitasking-using-coroutines-in-PHP.html</a></li>
<li>100% Asynchrone - 0% Callback en PHP - <a href="https://jolicode.com/equipe/joel-wurtz">Joel Wurtz</a> - PHP Tour Montpellier 2018 : <a href="https://www.youtube.com/watch?v=g1UgU5KMyMA">https://www.youtube.com/watch?v=g1UgU5KMyMA</a></li>
<li>Générateurs et Programmation Asynchrone: Mode d&rsquo;emploi - <a href="https://x.com/b_viguier">Benoit Viguier</a> - Forum PHP 2018 : <a href="https://www.youtube.com/watch?v=7TvIIt4c8uY">https://www.youtube.com/watch?v=7TvIIt4c8uY</a></li>
<li>En route vers le multi-tâche ! - Julien Bianchi - PHP Tour 2016 <a href="https://www.youtube.com/watch?v=FOeGfSbKkuY">https://www.youtube.com/watch?v=FOeGfSbKkuY</a></li>
<li>Differences between Multiprocessing, Multithreading and Coroutines execution in PHP : <a href="https://divinglaravel.com/asynchronous-php">https://divinglaravel.com/asynchronous-php</a></li>
<li>Differences between PHP Fibers RFC in PHP 8.1 vs Swoole Fibers and Coroutines : <a href="https://openswoole.com/article/php-fibers-rfc-vs-swoole-co">https://openswoole.com/article/php-fibers-rfc-vs-swoole-co</a></li>
<li>Wikipedia Coroutine : <a href="https://en.wikipedia.org/wiki/Coroutine#PHP">https://en.wikipedia.org/wiki/Coroutine#PHP</a></li>
<li>Coroutines in C : <a href="https://www.chiark.greenend.org.uk/~sgtatham/coroutines.html">https://www.chiark.greenend.org.uk/~sgtatham/coroutines.html</a></li>
</ul>
<h2 id="fibers-in-php">Fibers in PHP</h2>
<ul>
<li>PHP Fibers, l&rsquo;asynchrone au bout de la trompe : <a href="https://blog.ineat-group.com/2023/01/php-fibers-lasynchrone-au-bout-de-la-trompe">https://blog.ineat-group.com/2023/01/php-fibers-lasynchrone-au-bout-de-la-trompe</a></li>
<li>PHP RFC on Fibers : <a href="https://wiki.php.net/rfc/fibers">https://wiki.php.net/rfc/fibers</a></li>
<li>What Color is Your Function? Understand related issues with asynchronous code execution <a href="https://journal.stuffwithstuff.com/2015/02/01/what-color-is-your-function">https://journal.stuffwithstuff.com/2015/02/01/what-color-is-your-function</a></li>
<li>Wikipedia on Gree Threads <a href="https://en.wikipedia.org/wiki/Green_thread">https://en.wikipedia.org/wiki/Green_thread</a></li>
<li>PHP Fibers - Milko Kosturkov - PHP UK 2022 : <a href="https://www.youtube.com/watch?v=jx0c_3J1BV4">https://www.youtube.com/watch?v=jx0c_3J1BV4</a> and Fibers vs Generators vs Threads.</li>
</ul>
<h2 id="monads-and-php">Monads and PHP</h2>
<p>Article on Monads : <a href="https://blog.darkwood.com/article/les-monades-et-leur-utilisation-en-php">https://blog.darkwood.com/article/les-monades-et-leur-utilisation-en-php</a><br>
Slides on Monads : <a href="https://speakerdeck.com/matyo91/monads-and-usage-in-php">https://speakerdeck.com/matyo91/monads-and-usage-in-php</a><br>
Video on Monads : <a href="https://www.youtube.com/watch?v=0M6MhUpra9o">https://www.youtube.com/watch?v=0M6MhUpra9o</a></p>
<ul>
<li>What is a monad from <a href="https://x.com/seanski44">Sean Riley</a> : <a href="https://www.youtube.com/watch?v=t1e8gqXLbsU">https://www.youtube.com/watch?v=t1e8gqXLbsU</a></li>
<li>Why monads are useful : <a href="https://jameswestby.net/tech/why-monads-are-useful.html">https://jameswestby.net/tech/why-monads-are-useful.html</a></li>
<li>Promise is neither a Functor nor an Applicative nor a Monad <a href="https://stackoverflow.com/questions/45712106/why-are-promises-monads">https://stackoverflow.com/questions/45712106/why-are-promises-monads</a></li>
<li>Monads and Monoids : <a href="https://bartoszmilewski.com/2017/09/06/monads-monoids-and-categories">https://bartoszmilewski.com/2017/09/06/monads-monoids-and-categories</a></li>
<li>Go mad for monads : <a href="https://www.youtube.com/watch?v=F5fUgXFSH0Q">https://www.youtube.com/watch?v=F5fUgXFSH0Q</a></li>
<li>Functional PHP : <a href="https://www.youtube.com/watch?v=M3_xnTK6-pA">https://www.youtube.com/watch?v=M3_xnTK6-pA</a>, <a href="https://x.com/Crell">Crell</a> Functional utilities : <a href="https://github.com/Crell/fp">https://github.com/Crell/fp</a> and the very updated version of the talk, now as a book: <a href="https://leanpub.com/thinking-functionally-in-php/">https://leanpub.com/thinking-functionally-in-php/</a></li>
<li>Douglas Crockford: Monads and Gonads : <a href="https://www.youtube.com/watch?v=dkZFtimgAcM">https://www.youtube.com/watch?v=dkZFtimgAcM</a></li>
<li>Monoids view as Matematical theory for Monads : <a href="https://en.wikipedia.org/wiki/Monoid">https://en.wikipedia.org/wiki/Monoid</a></li>
<li>Lamphpda, PHP Lambda translation from Haskel : <a href="https://github.com/marcosh/lamphpda">https://github.com/marcosh/lamphpda</a></li>
<li>Errors and monads in PHP by <a href="https://x.com/Baptouuuu">Baptiste LANGLADE</a>: video <a href="https://www.youtube.com/watch?v=YfoLM0vWALM">https://www.youtube.com/watch?v=YfoLM0vWALM</a>, Github : <a href="https://github.com/Innmind/Immutable">https://github.com/Innmind/Immutable</a></li>
<li>Functional : <a href="https://github.com/whsv26/functional">https://github.com/whsv26/functional</a></li>
<li>Monad PHP : <a href="https://github.com/ircmaxell/monad-php">https://github.com/ircmaxell/monad-php</a></li>
<li>PHP-Option : <a href="https://github.com/schmittjoh/php-option">https://github.com/schmittjoh/php-option</a></li>
<li>Result-Type : <a href="https://github.com/GrahamCampbell/Result-Type">https://github.com/GrahamCampbell/Result-Type</a></li>
<li>Monad PHP <a href="https://github.com/ircmaxell/monad-php">https://github.com/ircmaxell/monad-php</a></li>
</ul>
<h2 id="y-combinator-and-php">Y-Combinator and PHP</h2>
<p>Article of Y-Combinator : <a href="https://blog.darkwood.com/article/y-combinator-en-php">https://blog.darkwood.com/article/y-combinator-en-php</a><br>
Slides of Y-Combinator : <a href="https://speakerdeck.com/matyo91/y-combinator-in-php">https://speakerdeck.com/matyo91/y-combinator-in-php</a><br>
Video of Y-Combinator : <a href="https://www.youtube.com/watch?v=QSS_ZcO8Q1g">https://www.youtube.com/watch?v=QSS_ZcO8Q1g</a></p>
<ul>
<li><a href="http://en.wikipedia.org/wiki/Lambda_calculus">Lambda Calculus - Wikipedia</a></li>
<li>Lambda calculus language explanation : <a href="https://tgdwyer.github.io/lambdacalculus">https://tgdwyer.github.io/lambdacalculus</a></li>
<li>Combinator : <a href="https://github.com/loophp/combinator">https://github.com/loophp/combinator</a></li>
<li>Lambda-php : <a href="https://github.com/igorw/lambda-php">https://github.com/igorw/lambda-php</a></li>
<li>Deriving the y combinator in 7 easy steps : <a href="https://gist.github.com/igstan/388351">https://gist.github.com/igstan/388351</a></li>
<li>Y combinator real life application: recursive memoization in clojure : <a href="https://blog.klipse.tech/lambda/2016/08/10/y-combinator-app.html">https://blog.klipse.tech/lambda/2016/08/10/y-combinator-app.html</a></li>
</ul>
<h2 id="messaging-approach-with-east-oriented-code-from-frédéric-hardy">Messaging approach with East oriented code from <a href="https://x.com/mageekguy">Frédéric Hardy</a></h2>
<ul>
<li>Article : <a href="http://blog.est.voyage/phpTour2015">http://blog.est.voyage/phpTour2015</a></li>
<li>Source code : <a href="https://github.com/estvoyage/phpTour2015">https://github.com/estvoyage/phpTour2015</a></li>
</ul>
<h2 id="chunk-computing-in-php">Chunk computing in PHP</h2>
<p>Article of Chunk computing : <a href="https://blog.darkwood.com/article/chunk-computing-en-php">https://blog.darkwood.com/article/chunk-computing-en-php</a><br>
Slides of Chunk computing : <a href="https://speakerdeck.com/matyo91/chunk-computing">https://speakerdeck.com/matyo91/chunk-computing</a><br>
Video of Chunk computing : <a href="https://www.youtube.com/watch?v=JBx4bjB8HIM">https://www.youtube.com/watch?v=JBx4bjB8HIM</a></p>
<h2 id="lambda-interpreter-in-php">Lambda Interpreter in PHP</h2>
<p>Article about creating a Lambda Interpreter: <a href="https://blog.darkwood.com/article/create-a-lambda-interpreter-in-php">https://blog.darkwood.com/article/create-a-lambda-interpreter-in-php</a>
Slides about creating a Lambda Interpreter: <a href="https://speakerdeck.com/matyo91/lambda-interpreter-in-php">https://speakerdeck.com/matyo91/lambda-interpreter-in-php</a>
Video about creating a Lambda Interpreter: <a href="https://www.youtube.com/watch?v=TsVHdYLQorM">https://www.youtube.com/watch?v=TsVHdYLQorM</a></p>
<p>Lambda calculus is a formal system in mathematical logic for expressing computation based on function abstraction and application. Key resources and implementations:</p>
<ul>
<li>
<p>Core Concepts:</p>
<ul>
<li>Functions as first-class citizens</li>
<li>Pure functions without side effects</li>
<li>Immutable data</li>
<li>No state or assignments</li>
</ul>
</li>
<li>
<p>Notable Implementations:</p>
<ul>
<li><a href="https://github.com/igorw/lambda-php">lambda-php</a> - A Lambda interpreter in PHP by Igor Wiedler</li>
<li><a href="https://github.com/loophp/combinator">loophp/combinator</a> - A collection of PHP combinators</li>
<li><a href="https://github.com/symfony/symfony/tree/7.3/src/Symfony/Component/ExpressionLanguage">Symfony Expression Language Integration</a> - For extending with lambda expressions</li>
</ul>
</li>
<li>
<p>Educational Resources:</p>
<ul>
<li><a href="https://personal.utdallas.edu/~gupta/courses/apl/lambda.pdf">Introduction to Lambda Calculus</a></li>
<li><a href="https://opendsa.cs.vt.edu/ODSA/Books/PL/html/Syntax.html">Lambda Syntax</a></li>
<li><a href="https://tomstu.art/programming-with-nothing">Programming with Nothing</a></li>
</ul>
</li>
</ul>
<p>The lambda calculus serves as the theoretical foundation for functional programming and provides powerful abstractions for data transformation and computation.</p>
<h2 id="functional-programming">Functional Programming</h2>
<ul>
<li>Functional Programming from Wikipedia : <a href="https://en.wikipedia.org/wiki/Functional_programming">https://en.wikipedia.org/wiki/Functional_programming</a></li>
<li>Functional Programming from <a href="https://x.com/haskellhutt">Graham Hutton</a> : <a href="http://tinyurl.com/haskell-notts">http://tinyurl.com/haskell-notts</a> (previously : put not with two &rsquo;t&rsquo; in the URI : <a href="https://people.cs.not.ac.uk/pszgmh/pgp.html">https://people.cs.not.ac.uk/pszgmh/pgp.html</a>)</li>
<li>Advanced Functional Programming from <a href="https://x.com/haskellhutt">Graham Hutton</a> : <a href="http://tinyurl.com/haskell-notts2">http://tinyurl.com/haskell-notts2</a> (previously : put not with two &rsquo;t&rsquo; in the URI : <a href="https://people.cs.not.ac.uk/pszgmh/afp.html">https://people.cs.not.ac.uk/pszgmh/afp.html</a>)</li>
</ul>
`}).add({id:9,href:"https://flow.darkwood.com/docs/getting-started/changelog/",title:"Changelog",description:"Changelog.",content:`<h1 id="changelog">Changelog</h1>
<p>Changelog can be found <a href="https://github.com/darkwood-com/darkwood-php-component-flow/blob/8.1/CHANGELOG.md">https://github.com/darkwood-com/darkwood-php-component-flow/blob/8.1/CHANGELOG.md</a></p>
`}).add({id:10,href:"https://flow.darkwood.com/docs/getting-started/inventory-intelligence/",title:"Inventory Intelligence",description:"Transform synthetic warehouse events into a ranked inventory summary with Flow.",content:`<h1 id="inventory-intelligence">Inventory Intelligence</h1>
<p>This executable example shows how a Flow can turn raw warehouse events into useful information without changing the Flow component itself. Its four stages normalize the records, group quantities and zones by item, rank the aggregates, and format a compact text histogram.</p>
<p>The dataset is original Darkwood material created for <code>darkwood-code-calendar-2026:01</code>. It is not derived from an Advent of Code statement, example, or personal input.</p>
<div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-shell" data-lang="shell"><span style="display:flex;"><span>php examples/inventory-intelligence.php
</span></span></code></pre></div><p>The complete source is available in <a href="https://github.com/darkwood-com/darkwood/blob/main/library/darkwood-php/src/Darkwood/Component/Flow/examples/inventory-intelligence.php"><code>examples/inventory-intelligence.php</code></a>.</p>
`}).add({id:11,href:"https://flow.darkwood.com/docs/getting-started/periodic-signal-processing/",title:"Periodic Signal Processing",description:"Group synthetic greenhouse telemetry by its position in a cycle with Flow.",content:`<h1 id="periodic-signal-processing">Periodic Signal Processing</h1>
<p>Twelve one-minute observations describe three rounds of a small greenhouse controller. A Flow groups observations by minute modulo four, counts states within each phase, and reports phases with mixed observations. Phase 3 records two idle readings and one vent reading, so the repeating schedule alone cannot explain every reading.</p>
<div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-shell" data-lang="shell"><span style="display:flex;"><span>php examples/periodic-signal-processing.php
</span></span></code></pre></div><div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-text" data-lang="text"><span style="display:flex;"><span>Phase 0: pump × 3
</span></span><span style="display:flex;"><span>Phase 1: idle × 3
</span></span><span style="display:flex;"><span>Phase 2: vent × 3
</span></span><span style="display:flex;"><span>Phase 3: idle × 2, vent × 1 (mixed)
</span></span></code></pre></div><p>Use a known sampling interval and cycle length. If a reading can be missing, carry its actual minute index through the pipeline. Otherwise a single missing observation shifts the phase of every subsequent sample.</p>
<p>The synthetic data belongs to Darkwood Code Calendar 2026 edition 02. <a href="https://github.com/darkwood-com/darkwood/blob/main/library/darkwood-php/src/Darkwood/Component/Flow/examples/periodic-signal-processing.php">Open the PHP source</a>.</p>
`}).add({id:12,href:"https://flow.darkwood.com/docs/getting-started/spatial-data-pipeline/",title:"Spatial Data Pipeline",description:"Rotate synthetic survey coordinates and aggregate measurements in spatial cells with Flow.",content:`<h1 id="spatial-data-pipeline">Spatial Data Pipeline</h1>
<p>Six original readings record the brightness of trail lights. Each row has an east coordinate, a north coordinate and a brightness reading. The Flow rotates coordinates a quarter turn counterclockwise, groups readings into four-metre cells and prints each cell’s sample count and mean brightness.</p>
<div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-shell" data-lang="shell"><span style="display:flex;"><span>php examples/spatial-data-pipeline.php
</span></span></code></pre></div><p>A point at <code>(-1, 3)</code> moves to <code>(-3, -1)</code>. The transformed point falls in cell <code>(-1, -1)</code> because floor rounds negative values down. Truncating toward zero would put it in the cell on the opposite side of the origin.</p>
<p>The cell summary keeps the sample count alongside the mean. Retain the original observations whenever you need to repeat the aggregation with a different cell size or origin.</p>
<p><a href="https://github.com/darkwood-com/darkwood/blob/main/library/darkwood-php/src/Darkwood/Component/Flow/examples/spatial-data-pipeline.php">Open the PHP source</a>. Original example for Darkwood Code Calendar 2026 edition 03.</p>
`}).add({id:13,href:"https://flow.darkwood.com/docs/getting-started/ordered-event-replay/",title:"Ordered Event Replay",description:"Restore source order before replaying a synthetic gate event log with Flow.",content:`<h1 id="ordered-event-replay">Ordered Event Replay</h1>
<p>A fictional gate controller publishes events with increasing sequence numbers. Delivery may arrive late or repeat. This Flow checks for conflicting operations with the same sequence number, collapses duplicate deliveries, sorts the log and replays its state.</p>
<div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-shell" data-lang="shell"><span style="display:flex;"><span>php examples/ordered-event-replay.php
</span></span></code></pre></div><div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-text" data-lang="text"><span style="display:flex;"><span>1 open → open
</span></span><span style="display:flex;"><span>2 inspect → open
</span></span><span style="display:flex;"><span>3 close → closed
</span></span></code></pre></div><p>The example assumes one publisher and a complete batch. On a live consumer, treat a sequence gap as missing information. Decide how long to wait and how to ask the publisher for a replay before applying later events. A position in one publisher&rsquo;s log does not define an order between independent publishers.</p>
<p><a href="https://github.com/darkwood-com/darkwood/blob/main/library/darkwood-php/src/Darkwood/Component/Flow/examples/ordered-event-replay.php">Open the PHP source</a>. Original example for Darkwood Code Calendar 2026 edition 04.</p>
`}).add({id:14,href:"https://flow.darkwood.com/docs/getting-started/workshop-state-map/",title:"Workshop State Map",description:"Find the minimum number of operations to reach each state in a fictional workshop.",content:`<h1 id="workshop-state-map">Workshop State Map</h1>
<p>A fictional packing station can scan a parcel and label it in either order. Both paths lead to the same ready state. Inspecting an untouched parcel leaves the station in the same state. The first stage uses a FIFO queue to visit each state once and assigns the minimum number of operations from the initial state. The second stage prints the state map.</p>
<p>Run from the Flow package root:</p>
<div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-shell" data-lang="shell"><span style="display:flex;"><span>php examples/workshop-state-map.php
</span></span></code></pre></div><div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-text" data-lang="text"><span style="display:flex;"><span>0 start
</span></span><span style="display:flex;"><span>1 scanned
</span></span><span style="display:flex;"><span>1 labelled
</span></span><span style="display:flex;"><span>2 ready
</span></span><span style="display:flex;"><span>3 verified
</span></span><span style="display:flex;"><span>4 sealed
</span></span></code></pre></div><p>This model groups histories by their available future operations. If a rule needs to know which operation happened first, the state must capture that fact. Each operation has equal weight here. To compare operations with different costs, use a shortest-path algorithm that accounts for their weights.</p>
<p><a href="https://github.com/darkwood-com/darkwood/blob/main/library/darkwood-php/src/Darkwood/Component/Flow/examples/workshop-state-map.php">Open the PHP source</a>. Original example for Darkwood Code Calendar 2026 edition 05.</p>
`}).add({id:15,href:"https://flow.darkwood.com/docs/getting-started/license/",title:"License",description:"License.",content:`<p>The MIT License (MIT)</p>
<p>Copyright (c) 2023 Darkwood</p>
<p>Permission is hereby granted, free of charge, to any person obtaining a copy of
this software and associated documentation files (the &ldquo;Software&rdquo;), to deal in
the Software without restriction, including without limitation the rights to
use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of
the Software, and to permit persons to whom the Software is furnished to do so,
subject to the following conditions:</p>
<p>The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.</p>
<p>THE SOFTWARE IS PROVIDED &ldquo;AS IS&rdquo;, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS
FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER
IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.</p>
`}).add({id:16,href:"https://flow.darkwood.com/docs/getting-started/plan-registration-check/",title:"Plan Registration Check",description:"Check a candidate plan transformation against independent control points.",content:`<h1 id="plan-registration-check">Plan Registration Check</h1>
<p>A fictional workshop already has a candidate transform that rotates points by a quarter turn and translates them. The pipeline applies it to three control points and measures the residual between predicted and observed positions. The bench is outside the one-metre tolerance and needs review.</p>
<p>Run from the Flow package root:</p>
<div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-shell" data-lang="shell"><span style="display:flex;"><span>php examples/plan-registration-check.php
</span></span></code></pre></div><div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-text" data-lang="text"><span style="display:flex;"><span>store: 0.0 m within tolerance
</span></span><span style="display:flex;"><span>exit: 1.0 m within tolerance
</span></span><span style="display:flex;"><span>bench: 3.0 m check
</span></span></code></pre></div><p>The control points are kept separate from the measurements that produced the candidate transform. This example assumes the same units on both plans.</p>
<p><a href="https://github.com/darkwood-com/darkwood/blob/main/library/darkwood-php/src/Darkwood/Component/Flow/examples/plan-registration-check.php">Open the PHP source</a>. Original example for Darkwood Code Calendar 2026 edition 06.</p>
`}).add({id:17,href:"https://flow.darkwood.com/docs/getting-started/measurement-loop-audit/",title:"Measurement Loop Audit",description:"Flag inconsistent loops in relative height measurements.",content:`<h1 id="measurement-loop-audit">Measurement Loop Audit</h1>
<p>Each row contains signed differences measured while walking around a closed survey route. In an exact loop, the sum is zero. The pipeline adds each loop independently and flags residuals above the fictional instruments’ one-centimetre tolerance.</p>
<p>Run from the Flow package root:</p>
<div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-shell" data-lang="shell"><span style="display:flex;"><span>php examples/measurement-loop-audit.php
</span></span></code></pre></div><div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-text" data-lang="text"><span style="display:flex;"><span>north: +0 cm within tolerance
</span></span><span style="display:flex;"><span>south: +1 cm within tolerance
</span></span><span style="display:flex;"><span>west: -2 cm check
</span></span></code></pre></div><p>An out-of-tolerance sum identifies a route to investigate. Repeated measurements or independent reference points are needed to identify the erroneous reading.</p>
<p><a href="https://github.com/darkwood-com/darkwood/blob/main/library/darkwood-php/src/Darkwood/Component/Flow/examples/measurement-loop-audit.php">Open the PHP source</a>. Original example for Darkwood Code Calendar 2026 edition 07.</p>
`}).add({id:18,href:"https://flow.darkwood.com/docs/getting-started/renewable-load-windows/",title:"Renewable Load Windows",description:"Check a fictional three-window load schedule with Darkwood Flow.",content:`<h1 id="renewable-load-windows">Renewable Load Windows</h1>
<p>If electricity generation changes over a shift, flexible loads can move to a window with enough capacity. This example audits a proposed schedule in fictional units. The first job sums the assigned loads within each window. The second reports whether they fit.</p>
<p>Run from the Flow package root:</p>
<div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-shell" data-lang="shell"><span style="display:flex;"><span>php examples/renewable-load-windows.php
</span></span></code></pre></div><div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-text" data-lang="text"><span style="display:flex;"><span>A 4/4 ready
</span></span><span style="display:flex;"><span>B 5/5 ready
</span></span><span style="display:flex;"><span>C 4/3 over capacity
</span></span></code></pre></div><p>Window C needs one unit of headroom or a change to the schedule. The example uses fixed capacities and evaluates a supplied plan.</p>
<p><a href="https://github.com/darkwood-com/darkwood/blob/main/library/darkwood-php/src/Darkwood/Component/Flow/examples/renewable-load-windows.php">PHP source</a></p>
`}).add({id:19,href:"https://flow.darkwood.com/docs/getting-started/seek-in-blocks/",title:"Seek in Blocks",description:"Read positions in variable-length blocks with a cumulative index.",content:`<h1 id="seek-in-blocks">Seek in Blocks</h1>
<p>Three short synthetic blocks occupy logical offsets 0 through 9. The first stage records exclusive end offsets. Binary search in the second stage locates the first end greater than each requested zero-based offset. The previous end gives the start of the selected block.</p>
<p>Run from the Flow package root:</p>
<div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-shell" data-lang="shell"><span style="display:flex;"><span>php examples/seek-in-blocks.php
</span></span></code></pre></div><div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-text" data-lang="text"><span style="display:flex;"><span>0: block 0, local offset 0 → A
</span></span><span style="display:flex;"><span>3: block 1, local offset 0 → D
</span></span><span style="display:flex;"><span>7: block 1, local offset 4 → H
</span></span><span style="display:flex;"><span>8: block 2, local offset 0 → I
</span></span><span style="display:flex;"><span>9: block 2, local offset 1 → J
</span></span></code></pre></div><p>The example uses ASCII marks and a byte-based index. With Unicode, choose an offset unit and use it consistently when indexing and reading.</p>
<p><a href="https://github.com/darkwood-com/darkwood/blob/main/library/darkwood-php/src/Darkwood/Component/Flow/examples/seek-in-blocks.php">Open the PHP source</a>. Original example for Darkwood Code Calendar 2026 edition 08.</p>
`}).add({id:20,href:"https://flow.darkwood.com/docs/getting-started/audit-a-route/",title:"Audit a Closed Route",description:"Check local junctions and verify that a six-stop route is one connected circuit.",content:`<p>Two depot layouts give every stop exactly two neighbours. Only one layout is
connected. This Flow example builds an adjacency list, walks each component,
then reports whether a single closed tour reaches every stop.</p>
<p>From the Flow component root, run:</p>
<div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-sh" data-lang="sh"><span style="display:flex;"><span>php examples/audit-a-route.php
</span></span></code></pre></div><div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-text" data-lang="text"><span style="display:flex;"><span>two loops: A,B,C | D,E,F → separate routes
</span></span><span style="display:flex;"><span>one route: A,B,C,D,E,F → one closed route
</span></span></code></pre></div><p><a href="https://github.com/darkwood-com/darkwood/blob/main/library/darkwood-php/src/Darkwood/Component/Flow/examples/audit-a-route.php">Open the PHP source</a>.
The depot layouts are synthetic.</p>
`}).add({id:21,href:"https://flow.darkwood.com/docs/getting-started/daily-lidar-canopy-profile/",title:"Read a Canopy Profile",description:"Aggregate synthetic LiDAR returns by height band and disclose the valid sample count.",content:`<p>This Darkwood Daily example applies a two-step Flow pipeline to two synthetic tiles.
It counts ground, understory and canopy returns separately, then reports the share of
canopy returns among the valid observations. Values below 0.5 m are tagged as ground,
values from 0.5 m up to 2 m as understory, and values of 2 m or more as canopy.</p>
<p>From the Flow component root, run:</p>
<div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-sh" data-lang="sh"><span style="display:flex;"><span>php examples/daily-lidar-canopy-profile.php
</span></span></code></pre></div><div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-text" data-lang="text"><span style="display:flex;"><span>edge: ground=1 understory=2 canopy=1 invalid=1 canopy_share=25%
</span></span><span style="display:flex;"><span>interior: ground=2 understory=0 canopy=3 invalid=1 canopy_share=60%
</span></span></code></pre></div><p>The example excludes missing and negative heights from the denominator. The cutoffs
are illustrative and the percentage describes the fraction of sample returns, not
canopy cover or a result from the Calperum dataset.</p>
<p><a href="https://github.com/darkwood-com/darkwood/blob/main/library/darkwood-php/src/Darkwood/Component/Flow/examples/daily-lidar-canopy-profile.php">Open the PHP source</a>.</p>
`}).add({id:22,href:"https://flow.darkwood.com/docs/getting-started/daily-editorial-labs/",title:"Darkwood Daily Labs",description:"Sixteen executable Flow examples accompanying the Darkwood Daily editorial series.",content:`<p>Each lab runs a small synthetic example and checks the result.
From the Flow component root, run all the labs or pass one lab name:</p>
<div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-sh" data-lang="sh"><span style="display:flex;"><span>php examples/daily-editorial-labs.php
</span></span><span style="display:flex;"><span>php examples/daily-editorial-labs.php repeated-hour
</span></span></code></pre></div><p><a href="https://github.com/darkwood-com/darkwood/blob/main/library/darkwood-php/src/Darkwood/Component/Flow/examples/daily-editorial-labs.php">Open the PHP source</a>.</p>
<h2 id="recovery-step">Recovery step</h2>
<p><code>recovery-step</code> finds the first confirmation of recovery after two consecutive
measurements within two units of the reference. Confirmation lands at index 3
(zero-based). An isolated near-reference measurement would leave the decision open.</p>
<h2 id="artist-split">Artist split</h2>
<p><code>artist-split</code> holds out both tracks by artist A for the test set. Only B&rsquo;s
track enters training. Grouping by artist avoids evaluating on a performer
whose other tracks already appeared in training.</p>
<h2 id="checkpoint-branches">Checkpoint branches</h2>
<p><code>checkpoint-branches</code> forks a stock of six into independent dispatch and
receipt scenarios. Their stocks become four and nine. The shared input remains six.</p>
<h2 id="sequence-exchange">Sequence exchange</h2>
<p><code>sequence-exchange</code> sends the first value of each segment to destination 0
and the second to destination 1. The input segments <code>[1,2]</code> and <code>[3,4]</code>
become <code>[1,3]</code> and <code>[2,4]</code>. This models redistribution without computing attention.</p>
<h2 id="close-a-route">Close a route</h2>
<p><code>close-a-route</code> follows successor links from the depot. A route needs to close
at the depot and visit every declared stop. Two closed subroutes fail and
a single closed tour passes.</p>
<h2 id="scoped-notifications">Scoped notifications</h2>
<p><code>scoped-notifications</code> routes three events by stream identifier. The A inbox
receives <code>[3,5]</code> and B receives <code>[8]</code>. These are routing results from synthetic
events and carry no performance claim about HTTP-client implementations.</p>
<h2 id="workspace-isolation">Workspace isolation</h2>
<p><code>workspace-isolation</code> keeps two jobs&rsquo; identically named outputs in separate
relative directories. A runner can dispose of the lint workspace while
retaining the unit test artifact.</p>
<h2 id="frame-window">Frame window</h2>
<p><code>frame-window</code> forms two-sample frames only from the first four valid samples.
The complete frames peak at 0.4 and 0.9. The fifth sample lies beyond the
declared measurement window.</p>
<h2 id="repeated-hour">Repeated hour</h2>
<p><code>repeated-hour</code> converts two Los Angeles wall-clock readings with explicit
offsets. The UTC instants are 08:38 and 09:38, 3,600 seconds apart.</p>
<h2 id="alert-deadline">Alert deadline</h2>
<p><code>alert-deadline</code> compares the first reading at or above 10 with confirmation
after three consecutive readings. They occur at zero-based indices 1 and 5.</p>
<h2 id="battery-margin">Battery margin</h2>
<p><code>battery-margin</code> compares paired errors per cell. Both methods have a mean
error of five units. The paired differences <code>[-1,1,1,-1]</code> show that their
results differ in both directions despite identical averages.</p>
<h2 id="canopy-heat">Canopy heat</h2>
<p><code>canopy-heat</code> steps through a synthetic exposure sequence with fixed increments
of +3 and −2. The sequence produces <code>[23,26,24,27,25]</code>. These values illustrate
accumulation and do not estimate temperatures in a forest.</p>
<h2 id="short-write">Short write</h2>
<p><code>short-write</code> sends <code>ABCDEF</code> through accepted byte counts of 2, 0, 3 and 1.
The unsent suffix is <code>CDEF</code>, <code>CDEF</code>, <code>F</code>, then empty. The output preserves
all six bytes in order.</p>
<h2 id="reservoir-offset">Reservoir offset</h2>
<p><code>reservoir-offset</code> calculates paired level differences. Three pairs differ
by 0.4 units and the final one by 1.2. The median baseline is 0.4, and the final
pair is flagged when its deviation exceeds 0.3.</p>
<h2 id="roster-check">Roster check</h2>
<p><code>roster-check</code> detects duplicate class identifiers and mismatched enrollment
totals separately. The repeated A row balances but fails uniqueness.
The C row fails the total check.</p>
<h2 id="snow-water">Snow water</h2>
<p><code>snow-water</code> converts depth in centimetres and density in kilograms per
cubic metre to millimetres of equivalent water. At 40 cm, inputs of 150 and
350 kg/m³ yield 60 and 140 mm. Missing density leaves the result unknown.</p>
`}).add({id:23,href:"https://flow.darkwood.com/docs/getting-started/",title:"Getting Started",description:"Getting Started Flow.",content:""}).add({id:24,href:"https://flow.darkwood.com/docs/",title:"Docs",description:"Docs Flow.",content:""}).add({id:25,href:"https://flow.darkwood.com/docs/getting-started/beacon-permit/",title:"Beacon Permit",description:"Route four lighthouse requests through an explicit permission table.",content:`<p>Run <strong>php examples/beacon-permit.php</strong> from the Flow component root.</p>
<p>The first stage pairs a trusted role and an action with a decision. The second prints the audit trail. No switch is connected.</p>
<table>
	<thead>
			<tr>
					<th>Role</th>
					<th>Action</th>
					<th>Result</th>
			</tr>
	</thead>
	<tbody>
			<tr>
					<td>scribe</td>
					<td>draft</td>
					<td>ALLOW</td>
			</tr>
			<tr>
					<td>scribe</td>
					<td>light</td>
					<td>DENY</td>
			</tr>
			<tr>
					<td>keeper</td>
					<td>light</td>
					<td>ALLOW</td>
			</tr>
			<tr>
					<td>guest</td>
					<td>read</td>
					<td>DENY</td>
			</tr>
	</tbody>
</table>
<p>Try replacing draft with publish. The scribe loses permission even when the log explicitly asks to publish. In a real service the authenticated session must supply the role independently of the text.</p>
`}).add({id:26,href:"https://flow.darkwood.com/docs/getting-started/bend-budget/",title:"Bend Budget",description:"Compare the two openings of a Christmas garland by counting direction changes.",content:`<p><a href="/midnight-garland.html">Play the midnight garland</a>. Light every window once, starting at A5 and ending at C2. Can you do it with ten clips, one per bend?</p>
<p>The <a href="https://github.com/darkwood-com/darkwood/blob/main/library/darkwood-php/src/Darkwood/Component/Flow/examples/bend-budget.php">PHP example</a> uses the twelve routes from the <a href="https://github.com/darkwood-com/darkwood/tree/main/library/content-adventofcode/2026/darkwood/day24">calendar solver</a>. Run <code>php examples/bend-budget.php</code> in the Flow component after installing its dependencies.</p>
<p>The first stage converts positions into signed steps. Moving from 20 to 21 to 22 gives +1 twice. From 22 to 17 the step changes to −5, so we add one clip. Group by the first step, then report the size and minimum of each group. Right leaves seven routes with a minimum of ten bends. Up leaves five with a minimum of eleven.</p>
`}).add({id:27,href:"https://flow.darkwood.com/docs/getting-started/chirp-gate/",title:"Chirp Gate",description:"Stop reading a toy bird call as soon as only one pattern remains.",content:`<p>Run <strong>php examples/chirp-gate.php</strong> in the Flow component. The first stage filters the four possible calls by their opening digits. The next prints a decision for each clip.</p>
<table>
	<thead>
			<tr>
					<th>Prefix</th>
					<th>Remaining calls</th>
					<th>Decision</th>
			</tr>
	</thead>
	<tbody>
			<tr>
					<td>3</td>
					<td>321</td>
					<td>Stop</td>
			</tr>
			<tr>
					<td>12</td>
					<td>123 and 122</td>
					<td>Listen again</td>
			</tr>
			<tr>
					<td>122</td>
					<td>122</td>
					<td>Stop</td>
			</tr>
			<tr>
					<td>9</td>
					<td>None</td>
					<td>Review</td>
			</tr>
	</tbody>
</table>
<p>Add 322 to the catalogue and rerun. The first decision now needs another pitch. A real field recorder also has to handle noise, unfamiliar singers and incorrect measurements.</p>
`}).add({id:28,href:"https://flow.darkwood.com/docs/getting-started/clue-census/",title:"Clue Census",description:"Find the clue pairs that turn a seven-star puzzle into a unique challenge.",content:`<p><a href="https://flow.darkwood.com/seven-stars.html">Play the seven-star puzzle</a>. Place one star per row, column and colored district. Stars cannot touch diagonally. Use Indice for a hint and Annuler to undo a move.</p>
<p>Run <code>php examples/clue-census.php</code> in the Flow component. The first stage extends legal placements one row at a time. Each plan keeps columns in insertion order, so its last key is the column just above the next row.</p>
<p>The second stage records the 21 unordered pairs in each complete layout. The third groups pairs by their number of completions. A pair that occurs just once gives a puzzle with a unique solution. Pairs with no solution never enter the histogram.</p>
<p>Of 586 feasible pairs, 51 work as unique clues. To check the accounting, multiply each frequency by its number of pairs and sum the products. You should get 155 × 21 = 3,255.</p>
<p><a href="https://github.com/darkwood-com/darkwood/blob/main/library/darkwood-php/src/Darkwood/Component/Flow/examples/clue-census.php">Read the PHP pipeline</a> · <a href="https://github.com/darkwood-com/darkwood/tree/main/library/content-adventofcode/2026/darkwood/day21">Challenge</a></p>
`}).add({id:29,href:"https://flow.darkwood.com/docs/getting-started/coverage-ceiling/",title:"Coverage Ceiling",description:"Find the highest attainable score for each edition size under two budgets.",content:`<p>Run <code>php examples/coverage-ceiling.php</code> in the Flow component of the Darkwood monorepo. In a standalone installation pass the path to <a href="https://github.com/darkwood-com/darkwood/blob/main/library/content-adventofcode/2026/darkwood/day19/options.csv">options.csv</a> as the first argument.</p>
<p>The first stage expands skip, brief and full formats, discarding plans above 100 minutes or 24 credits. The second groups the remaining plans by product count and keeps the best score per group. The printer ends with these rows.</p>
<div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-text" data-lang="text"><span style="display:flex;"><span>6 products: 82 points
</span></span><span style="display:flex;"><span>7 products: 81 points
</span></span><span style="display:flex;"><span>8 products: 76 points
</span></span></code></pre></div><p>A 95% quality floor requires 78 whole points. Seven products fit, eight do not. The <a href="https://github.com/darkwood-com/darkwood/tree/main/library/content-adventofcode/2026/darkwood/day19">challenge solver</a> then minimizes credits within the eligible group. This explains why the chosen plan scores 79 even though 81 is attainable.</p>
<p><a href="https://github.com/darkwood-com/darkwood/blob/main/library/darkwood-php/src/Darkwood/Component/Flow/examples/coverage-ceiling.php">Read the PHP pipeline</a></p>
`}).add({id:30,href:"https://flow.darkwood.com/docs/getting-started/cue-budget/",title:"Cue Budget",description:"Measure the time a caption appears alone when a second line enters.",content:`<p>Run <code>php examples/cue-budget.php</code> in the Flow component. Each packet contains two half-open intervals in milliseconds. The first stage measures their intersection and subtracts it from the first duration. The second prints both budgets.</p>
<table>
	<thead>
			<tr>
					<th>First</th>
					<th>Second</th>
					<th style="text-align: right">Shared</th>
					<th style="text-align: right">First alone</th>
			</tr>
	</thead>
	<tbody>
			<tr>
					<td>0–2000</td>
					<td>1750–2800</td>
					<td style="text-align: right">250</td>
					<td style="text-align: right">1750</td>
			</tr>
			<tr>
					<td>0–2000</td>
					<td>2000–3000</td>
					<td style="text-align: right">0</td>
					<td style="text-align: right">2000</td>
			</tr>
			<tr>
					<td>0–2000</td>
					<td>500–700</td>
					<td style="text-align: right">200</td>
					<td style="text-align: right">1800</td>
			</tr>
	</tbody>
</table>
<p>The last case splits the first caption’s solo time into two pieces. A total of 1800 ms does not guarantee a continuous 1800 ms window. For multiple concurrent captions, merge covered intervals before subtracting them to avoid counting the same millisecond twice.</p>
`}).add({id:31,href:"https://flow.darkwood.com/docs/getting-started/desk-guard/",title:"Desk Guard",description:"Detect the first repeated desk and document revision in a handoff trace.",content:`<p>Run <code>php examples/desk-guard.php</code>. Each packet is a complete trace. The first stage remembers step numbers for each desk and revision inside that packet. The second prints the decision.</p>
<table>
	<thead>
			<tr>
					<th>Steps starting at zero</th>
					<th>Result</th>
			</tr>
	</thead>
	<tbody>
			<tr>
					<td>A1 B1 A2</td>
					<td>Distinct states</td>
			</tr>
			<tr>
					<td>A1 B1 A2 C2 A2</td>
					<td>Review A2, steps 2 to 4</td>
			</tr>
	</tbody>
</table>
<p>Returning to A after an edit can be useful. Returning with exactly the same revision warrants inspection. If routing also depends on approvals, add the approval state to the key before drawing conclusions. A finite trace alone cannot prove that a system will run forever.</p>
`}).add({id:32,href:"https://flow.darkwood.com/docs/getting-started/dispatch-ledger/",title:"Dispatch ledger",description:"Compare a retry, a committed delivery, and a duplicate in Flow.",content:`<p>Run <code>php examples/dispatch-ledger.php</code> from the Flow package after installing dependencies.</p>
<p>The flow receives a batch of dispatch events with stable parcel labels. The first attempt for A3 fails, so a later event can deliver it. B7 has its own label. The final A3 event finds a committed delivery in the ledger.</p>
<div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-text" data-lang="text"><span style="display:flex;"><span>A3 retry
</span></span><span style="display:flex;"><span>A3 delivered
</span></span><span style="display:flex;"><span>B7 delivered
</span></span><span style="display:flex;"><span>A3 duplicate
</span></span></code></pre></div><p>The example keeps the ledger in memory for one run. A service that receives messages concurrently or across restarts needs a persistent uniqueness guarantee around the effect.</p>
`}).add({id:33,href:"https://flow.darkwood.com/docs/getting-started/field-mapping/",title:"Field mapping",description:"Read a known source field and distinguish a null value from an absent key.",content:`<p>Run <code>php examples/field-mapping.php</code> from the Flow package after installing dependencies.</p>
<p>The flow reads <code>raw_label</code> and emits <code>label</code> when the key is present. A present null value retains its meaning. Input that uses a different key is marked as missing. Defining each direction explicitly allows input and output contracts to evolve independently.</p>
<div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-json" data-lang="json"><span style="display:flex;"><span>{&#34;state&#34;:<span style="color:#009c00">&#34;mapped&#34;</span>,&#34;label&#34;:<span style="color:#009c00">&#34;Rose&#34;</span>}
</span></span><span style="display:flex;"><span>{&#34;state&#34;:<span style="color:#009c00">&#34;null&#34;</span>,&#34;label&#34;:<span style="color:#00f">null</span>}
</span></span><span style="display:flex;"><span>{&#34;state&#34;:<span style="color:#009c00">&#34;missing&#34;</span>}
</span></span></code></pre></div>`}).add({id:34,href:"https://flow.darkwood.com/docs/getting-started/finish-line/",title:"Finish Line",description:"Compare start and arrival times on a shared clock.",content:`<p>Run <code>php examples/finish-line.php</code>. Each packet carries a car name, a winding delay and a travel time in seconds. The first stage adds the two durations, the second writes the arrival time.</p>
<table>
	<thead>
			<tr>
					<th>Car</th>
					<th>Delay</th>
					<th>Travel</th>
					<th>Arrival</th>
			</tr>
	</thead>
	<tbody>
			<tr>
					<td>Blue</td>
					<td>1</td>
					<td>8</td>
					<td>9</td>
			</tr>
			<tr>
					<td>Orange</td>
					<td>3</td>
					<td>4</td>
					<td>7</td>
			</tr>
	</tbody>
</table>
<p>The order of printed packets is not the ranking. Compare their arrival values. Change the orange delay to five seconds to obtain a tie.</p>
`}).add({id:35,href:"https://flow.darkwood.com/docs/getting-started/frame-proof/",title:"Frame Proof",description:"Detect a stale photo export even when its filename stays the same.",content:`<p>A photographer removes a streetlight from a photograph. The thumbnail still has its original number. Can the old export be used?</p>
<p>Run <strong>php examples/frame-proof.php</strong> from the Flow component. The first stage fingerprints a revision and a width. The second compares that fingerprint with the one recorded after checking the last export.</p>
<pre><code>041 keep
042 render separately
043 inspect
</code></pre>
<p>Change the width of 041 to 400. It now needs a separate render even though the revision matches. A missing record on 043 calls for inspection. No files are overwritten.</p>
<p>In production, use an immutable revision of each input and include all rendering settings. Decode and check the actual output before accepting a matching record.</p>
`}).add({id:36,href:"https://flow.darkwood.com/docs/getting-started/gap-budget/",title:"Gap Budget",description:"Keep phrases intact when packing audio segments into a fixed upload budget.",content:`<p>Run <strong>php examples/gap-budget.php</strong> from the Flow component. The first stage fills each part in order, opening a new one only when the next phrase would exceed 15,000,000 bytes. The second prints the remaining budget.</p>
<table>
	<thead>
			<tr>
					<th>Part</th>
					<th>Phrases in bytes</th>
					<th>Room left</th>
			</tr>
	</thead>
	<tbody>
			<tr>
					<td>1</td>
					<td>7,000,000 + 8,000,000</td>
					<td>0</td>
			</tr>
			<tr>
					<td>2</td>
					<td>6,000,000</td>
					<td>9,000,000</td>
			</tr>
	</tbody>
</table>
<p>Try swapping the last two phrases. The first part then leaves 2,000,000 bytes. These are sample sizes. Measure the encoded file again after adding headers or overlap.</p>
`}).add({id:37,href:"https://flow.darkwood.com/docs/getting-started/gate-echoes/",title:"Gate Echoes",description:"Separate replayed runs from repeated notices in a PHP pipeline.",content:`<p>One dispatcher sends five events to one board. Run the example from the Flow component root.</p>
<div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-sh" data-lang="sh"><span style="display:flex;"><span>php examples/gate-echoes.php
</span></span></code></pre></div><div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-text" data-lang="text"><span style="display:flex;"><span>A at 0, C at 10, D at 20
</span></span></code></pre></div><p>The first stage keeps the first occurrence of every run ID. The second remembers when a normalized message last appeared. B was processed at minute 6 and kept off the board. When it returns at minute 20, its ID is already known. D can therefore use that slot. Try giving B a new ID at minute 20 and see which run wins.</p>
<p><a href="https://github.com/darkwood-com/darkwood/blob/main/library/darkwood-php/src/Darkwood/Component/Flow/examples/gate-echoes.php">Read the PHP example</a> or <a href="https://github.com/darkwood-com/darkwood/tree/main/library/content-adventofcode/2026/darkwood/day16">try the two-channel version</a>.</p>
`}).add({id:38,href:"https://flow.darkwood.com/docs/getting-started/ice-maze/",title:"Ice Maze Audit",description:"Count rooms, passages and dead ends from a generated map.",content:`<p>Run <code>php examples/ice-maze.php</code> in the Flow component. The pipeline reads the <a href="https://github.com/darkwood-com/darkwood/blob/main/library/darkwood-php/src/Darkwood/Component/Flow/examples/ice-maze.txt">frozen maze</a> for seed 20261217.</p>
<div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-text" data-lang="text"><span style="display:flex;"><span>204 rooms, 203 passages, 23 dead ends
</span></span></code></pre></div><p>Only odd rows and odd columns contain room centers, counting from zero. The first stage counts the open sides of each room. The second divides their sum by two because a passage touches two rooms. Rooms with one open side are dead ends. The final stage prints the totals.</p>
<p>The edge count alone cannot prove connectivity. A loop and an isolated room could cancel out in the total. The <a href="https://github.com/darkwood-com/darkwood/tree/main/library/content-adventofcode/2026/darkwood/day17">generator</a> connects each new room to one already visited.</p>
<p><a href="https://github.com/darkwood-com/darkwood/blob/main/library/darkwood-php/src/Darkwood/Component/Flow/examples/ice-maze.php">Read the PHP pipeline</a></p>
`}).add({id:39,href:"https://flow.darkwood.com/docs/getting-started/lamp-census/",title:"Lamp Census",description:"Group 2,047 different states of a ring of lamps by brightness.",content:`<p><a href="/wreath.html">Explore the interactive wreath (French controls)</a>. Press + for one tick or drag the slider to compare the start and end.</p>
<p>Run <code>php examples/lamp-census.php</code> in the Flow component. The first stage updates 23 lamps simultaneously. A lamp lights up when one or three lamps in its neighborhood are on, including itself. The stage records a count only if the entire arrangement is new.</p>
<p>The second stage groups those counts. The last stage multiplies each brightness by its frequency to check the energy bill for one cycle.</p>
<div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-text" data-lang="text"><span style="display:flex;"><span> 3 lamps: 1 tick
</span></span><span style="display:flex;"><span> 5 lamps: 16 ticks
</span></span><span style="display:flex;"><span>11 lamps: 666 ticks
</span></span></code></pre></div><p>These three rows are an extract. All nine rows together account for 2,047 ticks and 23,529 lamp-ticks. Stopping at the first return to five lamps would miss most of the cycle.</p>
<p><a href="https://github.com/darkwood-com/darkwood/blob/main/library/darkwood-php/src/Darkwood/Component/Flow/examples/lamp-census.php">PHP pipeline</a> · <a href="https://github.com/darkwood-com/darkwood/tree/main/library/content-adventofcode/2026/darkwood/day20">Challenge and interactive page generator</a></p>
`}).add({id:40,href:"https://flow.darkwood.com/docs/getting-started/lift-audit/",title:"Lift Audit",description:"Compare work and move counts by replaying a crane log with Flow.",content:`<p><a href="https://flow.darkwood.com/gift-stack.html">Play the gift stack</a> before reading the logs. Tap the last box the clamp should lift. Each box weighs one kilogram.</p>
<p>Run <a href="https://github.com/darkwood-com/darkwood/blob/main/library/darkwood-php/src/Darkwood/Component/Flow/examples/lift-audit.php">lift-audit.php</a> from the Flow directory with <code>php examples/lift-audit.php</code>.</p>
<p>The first stage turns each lift into a new stack and records its mass. The second counts flips and sums kilograms. The last prints the final order so that a cheap but incomplete plan is easy to spot.</p>
<p>Try adding two identical lifts of size 3. They leave the order unchanged and add 6 kg to the bill.</p>
`}).add({id:41,href:"https://flow.darkwood.com/docs/getting-started/pane-census/",title:"Pane Census",description:"Turn every legal tiling of a stained glass window into a score histogram.",content:`<p><a href="https://flow.darkwood.com/christmas-window.html">Play the Christmas window</a>. Tap two panes sharing an edge. A frame earns a point if its symbols match. Cover every pane before counting your score.</p>
<p>Run <a href="https://github.com/darkwood-com/darkwood/blob/main/library/darkwood-php/src/Darkwood/Component/Flow/examples/pane-census.php">pane-census.php</a> with <code>php examples/pane-census.php</code> in the Flow directory.</p>
<p>The first stage pairs the first uncovered pane with its right or lower neighbor. Only complete windows contribute scores. The second stage counts occurrences and sorts the bins. The final stage prints one star per tiling.</p>
<p>The tallest bar is at six points, with 26 windows. Only one window scores eleven. Try changing the top left symbol from B to C. The distribution changes, but the bars must still add up to 100 because the pillars have not moved.</p>
`}).add({id:42,href:"https://flow.darkwood.com/docs/getting-started/parcel-log/",title:"Parcel Log",description:"Detect repeated parcel labels within one process.",content:`<p>Run <code>php examples/parcel-log.php</code>. The first stage remembers labels. The second prints a decision for each packet.</p>
<div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-text" data-lang="text"><span style="display:flex;"><span>P9 ship
</span></span><span style="display:flex;"><span>P9 receipt
</span></span><span style="display:flex;"><span>Q3 ship
</span></span></code></pre></div><p>Restart the process and P9 ships again. A real dispatcher needs a durable receipt and coordination with the carrier. An in-memory set cannot establish what the carrier actually did.</p>
`}).add({id:43,href:"https://flow.darkwood.com/docs/getting-started/parcel-review/",title:"Parcel Review",description:"Route a changed delivery label back to the reviewer.",content:`<p>Run <strong>php examples/parcel-review.php</strong> in Flow. The first stage compares two flat records with strict value types. The second prints <strong>Review venue</strong> because the approved North label has become South.</p>
<p>Try removing copies from the outgoing record. Both venue and copies now require review. Reorder the original keys without editing their values to get <strong>Unchanged</strong>.</p>
<p>This exercise finds differences in trusted snapshots. It does not authenticate the reviewer or authorize a shipment.</p>
`}).add({id:44,href:"https://flow.darkwood.com/docs/getting-started/proof-roster/",title:"Proof Roster",description:"Detect a missing test even when the expected and actual totals agree.",content:`<p>Run <strong>php examples/proof-roster.php</strong> in the Flow component. Three completion events arrive. One test ran twice and another never reported.</p>
<table>
	<thead>
			<tr>
					<th>Name</th>
					<th>Observation</th>
			</tr>
	</thead>
	<tbody>
			<tr>
					<td>login</td>
					<td>observed</td>
			</tr>
			<tr>
					<td>export</td>
					<td>repeated</td>
			</tr>
			<tr>
					<td>refund</td>
					<td>missing</td>
			</tr>
	</tbody>
</table>
<p>Replace the second export with refund. The roster now balances. This stage checks the presence of expected names only. Check the result of each test and reject unexpected names before approving a release.</p>
`}).add({id:45,href:"https://flow.darkwood.com/docs/getting-started/quay-clock/",title:"Quay Clock",description:"Inspect outstanding deliveries at a fixed clock tick.",content:`<p>At minute 30 the dispatch tray is empty. A left at 8, B at 2, C at 24 and D at 20. Only B has a receipt. Which calls are worth checking at the ten-minute mark?</p>
<p>Run <code>php examples/quay-clock.php</code>. Each packet carries a name, a dispatch minute and a receipt flag. The first stage tests the receipt before it compares elapsed time with the threshold. The second prints a decision.</p>
<div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-text" data-lang="text"><span style="display:flex;"><span>A check
</span></span><span style="display:flex;"><span>B closed
</span></span><span style="display:flex;"><span>C wait
</span></span><span style="display:flex;"><span>D check
</span></span></code></pre></div><p>D is exactly on the boundary. Change the threshold to 11 and D will wait. A check is an invitation to inspect the work, never an automatic second dispatch.</p>
`}).add({id:46,href:"https://flow.darkwood.com/docs/getting-started/rank-gallery-routes/",title:"Rank Gallery Routes",description:"Compare complete routes through a fictional museum.",content:`<p>Compare routes between two museum wings. Each terminal-to-terminal leg is already measured and each doorway adds one step. The pipeline sums each route, sorts the totals, and prints the results.</p>
<p>Run from the Flow component root.</p>
<div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-sh" data-lang="sh"><span style="display:flex;"><span>php examples/rank-gallery-routes.php
</span></span></code></pre></div><div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-text" data-lang="text"><span style="display:flex;"><span>South: 9 steps
</span></span><span style="display:flex;"><span>North: 16 steps
</span></span></code></pre></div><p>The north door is closer to the entrance. The south route still wins because its remaining leg is shorter. This example compares two known routes using original data.</p>
<p><a href="https://github.com/darkwood-com/darkwood/blob/main/library/darkwood-php/src/Darkwood/Component/Flow/examples/rank-gallery-routes.php">Open the PHP source</a>.</p>
`}).add({id:47,href:"https://flow.darkwood.com/docs/getting-started/receipt-frontier/",title:"Receipt Frontier",description:"Find the first sheet that needs inspection after a printer loses contact.",content:`<p>Run <strong>php examples/receipt-frontier.php</strong> from the Flow component. The manifest contains sheets 41, 42, 43 and 47. The first stage removes jobs with receipts. The second reports the earliest remaining sheet in manifest order.</p>
<table>
	<thead>
			<tr>
					<th>Receipts</th>
					<th>Inspection</th>
			</tr>
	</thead>
	<tbody>
			<tr>
					<td>43, 41, 43</td>
					<td>42</td>
			</tr>
			<tr>
					<td>43, 41, 42</td>
					<td>47</td>
			</tr>
			<tr>
					<td>43, 41, 42, 47</td>
					<td>Order complete</td>
			</tr>
	</tbody>
</table>
<p>A missing receipt calls for checking the press ledger before a reprint. The duplicate 43 gives no information about 42. Sheets 44 to 46 belong to a different order.</p>
`}).add({id:48,href:"https://flow.darkwood.com/docs/getting-started/receipt-replay/",title:"Receipt Replay",description:"Plan a safe retry after a missing delivery receipt.",content:`<p>Five jobs arrive for edition 13. Two request the same French blog post. The English post has no receipt. The German request was explicitly rejected. The French feed has never been sent.</p>
<p>Run from the Flow component root.</p>
<div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-sh" data-lang="sh"><span style="display:flex;"><span>php examples/receipt-replay.php
</span></span></code></pre></div><div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-text" data-lang="text"><span style="display:flex;"><span>skip blog:fr
</span></span><span style="display:flex;"><span>check blog:en
</span></span><span style="display:flex;"><span>send blog:de
</span></span><span style="display:flex;"><span>send feed:fr
</span></span></code></pre></div><p>The first stage removes identical requests within this batch. The second consults a simulated ledger. The last prints a plan without sending anything. Change the English receipt to <code>published</code> and rerun. Only its decision changes.</p>
<p>Here the entire batch shares one edition and account. Include both in the key when mixing batches. In production, reserve the key atomically before delivery and persist the result across restarts.</p>
<p><a href="https://github.com/darkwood-com/darkwood/blob/main/library/darkwood-php/src/Darkwood/Component/Flow/examples/receipt-replay.php">Open the PHP source</a></p>
`}).add({id:49,href:"https://flow.darkwood.com/docs/getting-started/rim-distance/",title:"Rim Distance",description:"Measure the signed distance from a point to a circle in Flow.",content:`<p>Run <code>php examples/rim-distance.php</code> in the Flow component. Each packet holds a horizontal offset, a vertical offset and a positive radius, in the same units. The first stage subtracts the radius from the length of the offset vector. The next prints the signed result.</p>
<table>
	<thead>
			<tr>
					<th>Point</th>
					<th>Radius</th>
					<th>Output</th>
			</tr>
	</thead>
	<tbody>
			<tr>
					<td>(0, 2)</td>
					<td>5</td>
					<td>−3.00</td>
			</tr>
			<tr>
					<td>(3, 4)</td>
					<td>5</td>
					<td>+0.00</td>
			</tr>
			<tr>
					<td>(0, 7)</td>
					<td>5</td>
					<td>+2.00</td>
			</tr>
	</tbody>
</table>
<p>The sign selects the side of the rim. Use the unrounded magnitude when testing a tolerance. For an annulus with half-width 0.25, accept both −0.25 and +0.25.</p>
`}).add({id:50,href:"https://flow.darkwood.com/docs/getting-started/route-audit/",title:"Route Audit",description:"Compare elapsed minutes across three simulated delivery traces.",content:`<p>Run <code>php examples/route-audit.php</code> in the Flow component. Each row lists the minutes spent on six consecutive links in the <a href="https://github.com/darkwood-com/darkwood/tree/main/library/content-adventofcode/2026/darkwood/day18">winter market network</a>. These are fictional timings.</p>
<p>The first stage sums each trace. The second keeps the labels while sorting by arrival time and subtracts the best time. The last stage prints the delay.</p>
<div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-text" data-lang="text"><span style="display:flex;"><span>Review + RSS: 14 min (+0)
</span></span><span style="display:flex;"><span>Review + digest: 16 min (+2)
</span></span><span style="display:flex;"><span>Preview + RSS: 21 min (+7)
</span></span></code></pre></div><p>Try changing the last entry of the first array from 2 to 4. Only that trace changes. This compares recorded trips. To simulate a shared link failure across all possible routes, use the network solver linked above.</p>
<p><a href="https://github.com/darkwood-com/darkwood/blob/main/library/darkwood-php/src/Darkwood/Component/Flow/examples/route-audit.php">Read the PHP pipeline</a></p>
`}).add({id:51,href:"https://flow.darkwood.com/docs/getting-started/slot-costs/",title:"Slot Costs",description:"Compare the full cost of two possible schedules in PHP.",content:`<p>Two fictional jobs share one morning and one evening slot. A costs 1 credit in the morning or 3 in the evening. B costs 2 or 9. Both orders are allowed.</p>
<p>Run from the Flow component root.</p>
<div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-sh" data-lang="sh"><span style="display:flex;"><span>php examples/slot-costs.php
</span></span></code></pre></div><div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-text" data-lang="text"><span style="display:flex;"><span>BA: 5 credits
</span></span><span style="display:flex;"><span>AB: 10 credits
</span></span></code></pre></div><p>The first stage prices each complete schedule. The next sorts the totals. The last prints the ranking. Change the evening price of B to 4 to make both schedules cost 5. At 3, AB wins.</p>
<p><a href="https://github.com/darkwood-com/darkwood/blob/main/library/darkwood-php/src/Darkwood/Component/Flow/examples/slot-costs.php">Read the PHP example</a> or <a href="https://github.com/darkwood-com/darkwood/tree/main/library/content-adventofcode/2026/darkwood/day15">try the full 24-edition challenge</a>.</p>
`}).add({id:52,href:"https://flow.darkwood.com/docs/getting-started/slot-waste/",title:"Slot Waste",description:"Find padding slots in two different schedules for four token sequences.",content:`<p>Run <strong>php examples/slot-waste.php</strong> in Flow. Each pair is padded to the longer sequence. The first stage measures the length difference in each pair. The second adds the two gaps.</p>
<table>
	<thead>
			<tr>
					<th>Input lengths</th>
					<th style="text-align: right">Empty slots</th>
					<th style="text-align: right">Total slots</th>
			</tr>
	</thead>
	<tbody>
			<tr>
					<td>2, 9, 3, 8</td>
					<td style="text-align: right">7 + 5 = 12</td>
					<td style="text-align: right">34</td>
			</tr>
			<tr>
					<td>2, 3, 8, 9</td>
					<td style="text-align: right">1 + 1 = 2</td>
					<td style="text-align: right">24</td>
			</tr>
	</tbody>
</table>
<p>Try four equal lengths. Both schedules now have zero padding. Measure wait time independently if requests arrive one by one.</p>
`}).add({id:53,href:"https://flow.darkwood.com/docs/getting-started/spill-path/",title:"Spill Path",description:"Measure the distance from a changed layer to its dependants.",content:`<p>Run <strong>php examples/spill-path.php</strong> in the Flow component. Each input names a changed layer. The first stage follows arrows from ingredients to consumers and records the shortest distance in edges. The second prints each affected layer once.</p>
<table>
	<thead>
			<tr>
					<th>Change</th>
					<th>One hop</th>
					<th>Two hops</th>
			</tr>
	</thead>
	<tbody>
			<tr>
					<td>pine</td>
					<td>shore, reflection</td>
					<td>card</td>
			</tr>
			<tr>
					<td>sky</td>
					<td>shore</td>
					<td>card</td>
			</tr>
	</tbody>
</table>
<p>A sky edit leaves the water texture intact in this model because the reflection uses only the trees. Extend the example by adding reflection to the sky list and compare the two runs. A hop count helps explain impact. A build still has to wait for every required input.</p>
`}).add({id:54,href:"https://flow.darkwood.com/docs/getting-started/stream-seal/",title:"Stream Seal",description:"Detect missing packets and unclosed streams before publishing.",content:`<p>Run <code>php examples/stream-seal.php</code> in the Flow component. The first stage checks an ordered batch. The second prints its status.</p>
<table>
	<thead>
			<tr>
					<th>Events</th>
					<th>Status</th>
					<th>Decision</th>
			</tr>
	</thead>
	<tbody>
			<tr>
					<td>1 2 3</td>
					<td>pending</td>
					<td>Keep a draft</td>
			</tr>
			<tr>
					<td>1 2 3 end</td>
					<td>complete</td>
					<td>Release</td>
			</tr>
			<tr>
					<td>1 3 end</td>
					<td>invalid</td>
					<td>Investigate the missing second packet</td>
			</tr>
			<tr>
					<td>1 end 2</td>
					<td>invalid</td>
					<td>Investigate data after closure</td>
			</tr>
	</tbody>
</table>
<p>This example uses one-based sequence numbers and an explicit end event. A complete sequence says nothing about the factual accuracy of its contents. A real receiver also needs a timeout and a stable stream identifier.</p>
`}).add({id:55,href:"https://flow.darkwood.com/docs/getting-started/topic-bridges/",title:"Topic Bridges",description:"Find intermediate cards by intersecting topics in PHP.",content:`<p>Which cards can link Advent of Code to Slide in two hops? This small example tests four candidates. A match needs one topic in common with each endpoint.</p>
<div class="highlight"><pre tabindex="0" style="background-color:#fff;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-text-size-adjust:none;"><code class="language-sh" data-lang="sh"><span style="display:flex;"><span>php examples/topic-bridges.php
</span></span><span style="display:flex;"><span>php examples/topic-bridges.php php
</span></span></code></pre></div><p>The first run lists three choices. Uniflow shares PHP with the starting card but has no topic in common with Slide. Ignoring PHP removes all three routes. This only rules out two-hop routes among the candidates. Use the <a href="https://github.com/darkwood-com/darkwood/tree/main/library/content-adventofcode/2026/darkwood/day14">full graph traversal</a> to check longer paths.</p>
<p><a href="https://github.com/darkwood-com/darkwood/blob/main/library/darkwood-php/src/Darkwood/Component/Flow/examples/topic-bridges.php">Open the PHP example</a></p>
`}).add({id:56,href:"https://flow.darkwood.com/docs/getting-started/vote-trace/",title:"Vote Trace",description:"Route conflicting verdicts to a review queue by case number.",content:`<p>Run <code>php examples/vote-trace.php</code>. Each packet holds a case number and two boolean decisions. The first stage compares the votes and the second prints the case number with the next action.</p>
<table>
	<thead>
			<tr>
					<th>Case</th>
					<th>Judge A</th>
					<th>Judge B</th>
					<th>Result</th>
			</tr>
	</thead>
	<tbody>
			<tr>
					<td>1</td>
					<td>yes</td>
					<td>yes</td>
					<td>agree</td>
			</tr>
			<tr>
					<td>2</td>
					<td>yes</td>
					<td>no</td>
					<td>review</td>
			</tr>
			<tr>
					<td>3</td>
					<td>no</td>
					<td>yes</td>
					<td>review</td>
			</tr>
			<tr>
					<td>4</td>
					<td>no</td>
					<td>no</td>
					<td>agree</td>
			</tr>
	</tbody>
</table>
<p>Both judges accept half of the cases. Agreement includes the joint rejection. Change the second ballot to match the first and compare the number of cases needing review. Agreement cannot establish accuracy without an independent decision.</p>
`}).add({id:57,href:"https://flow.darkwood.com/docs/getting-started/yield-ledger/",title:"Yield Ledger",description:"Keep the cost of rejected batches when comparing two ticket desks.",content:`<p>Run <strong>php examples/yield-ledger.php</strong> from the component root. Each row supplies a desk, a cost in cents and a count of accepted tickets in a teaching example.</p>
<p>Desk A spends 300 cents twice. Only the second batch yields five valid tickets. Desk B spends 800 cents for ten. Desk C never produces a usable ticket.</p>
<pre><code>A 120.00 cents
B 80.00 cents
C undefined
</code></pre>
<p>The first stage sums both columns per desk, even for empty batches. The second divides once per desk. Try dropping the first row. The apparent cost at A halves because the failed attempt disappeared.</p>
`}),search.addEventListener("input",t,!0),suggestions.addEventListener("click",n,!0);function t(){const n=5;var s=this.value,o=e.search(s,{limit:n,enrich:!0});suggestions.classList.remove("d-none"),suggestions.innerHTML="";const t={};o.forEach(e=>{e.result.forEach(e=>{t[e.doc.href]=e.doc})});for(const s in t){const o=t[s],e=document.createElement("div");if(e.innerHTML="<a href><span></span><span></span></a>",e.querySelector("a").href=s,e.querySelector("span:first-child").textContent=o.title,e.querySelector("span:nth-child(2)").textContent=o.description,suggestions.appendChild(e),suggestions.childElementCount==n)break}}function n(){for(;suggestions.lastChild;)suggestions.removeChild(suggestions.lastChild);return!1}})()