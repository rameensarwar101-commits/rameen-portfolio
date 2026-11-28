@extends('layouts.app')

@section('content')

{{-- Values prepared once, used further down the page --}}
@php
    // Numbers for the counters in the About section
    $done = collect($projects)->where('status', 'Completed')->count();
    $wip  = count($projects) - $done;

    // Opens Gmail compose in the browser (works even without a mail app)
    $gmail = 'https://mail.google.com/mail/?view=cm&to=' . $profile['email'];
@endphp


{{-- ============================== HERO ============================== --}}
<section id="hero">
    <div class="wrap hg">

        <div>
            <div class="lbl fade" style="--d:.1s">
                Web developer · {{ $profile['location'] }}
            </div>

            <h1 id="nm">
                <span class="ln">{{ $profile['first'] }}</span>
                <span class="ln">{{ $profile['last'] }}</span>
            </h1>

            <div class="role fade" style="--d:1.1s">
                <span>I’m a</span>
                <b id="ty"></b>
                <span class="caret"></span>
            </div>

            <p class="sub fade" style="--d:1.25s">
                {{ $profile['tagline'] }}
            </p>

            <div class="cta fade" style="--d:1.4s">
                <a class="btn fill" href="#work">View my work <i>→</i></a>
                <a class="btn" href="{{ $profile['linkedin'] }}" target="_blank" rel="noopener">LinkedIn <i>↗</i></a>
            </div>
        </div>

        <div class="art" id="art">
            <div class="pnl" data-d="10"></div>
            <div class="c1 fl1" data-d="-22"></div>
            <div class="c2 fl2" data-d="28"></div>
            <div class="arch fl3" data-d="16"><span>RS</span></div>
        </div>

    </div>

    <div class="scroll lbl">Scroll</div>
</section>


{{-- Scrolling skills strip (filled by portfolio.js) --}}
<div class="mq">
    <div id="mq"></div>
</div>


{{-- ============================== ABOUT ============================== --}}
<section id="about">
    <div class="wrap">

        <h2 class="rv">About</h2>

        <div class="ag">

            <p class="lede rv">{{ $profile['lede'] }}</p>

            <div class="rv" style="--d:.15s">

                @foreach ($profile['about'] as $paragraph)
                    <p>{{ $paragraph }}</p>
                @endforeach

                <div class="facts">
                    @foreach ($facts as $fact)
                        <div>
                            <span class="lbl">{{ $fact[0] }}</span>
                            <span>{{ $fact[1] }}</span>
                        </div>
                    @endforeach
                </div>

            </div>
        </div>

        <div class="stats">
            <div class="st rv">
                <b data-n="{{ count($projects) }}">0</b>
                Projects
            </div>

            <div class="st rv" style="--d:.1s">
                <b data-n="{{ $done }}">0</b>
                Completed
            </div>

            <div class="st rv" style="--d:.2s">
                <b data-n="{{ $wip }}">0</b>
                In progress
            </div>
        </div>

    </div>
</section>


{{-- ============================== SKILLS ============================== --}}
<section id="skills" style="padding-top:20px">
    <div class="wrap">

        <h2 class="rv">Skills</h2>

        <div class="sg">
            @foreach ($skills as $group)
                <div class="sk rv" style="{{ '--d:' . ($loop->index * 0.12) . 's' }}">
                    <h3>{{ $group['title'] }}</h3>

                    <ul>
                        @foreach ($group['items'] as $item)
                            <li>{{ $item }}</li>
                        @endforeach
                    </ul>
                </div>
            @endforeach
        </div>

    </div>
</section>


{{-- ============================== WORK ============================== --}}
{{-- One block per project. The mockup comes from partials/mock-*.blade.php --}}
<section id="work" style="padding-top:20px">
    <div class="wrap">

        <h2 class="rv">Selected work</h2>

        @foreach ($projects as $p)
            <article class="pj {{ $loop->even ? 'rev' : '' }}">

                <div class="info rv">
                    <span class="pn">{{ sprintf('%02d', $loop->iteration) }}</span>
                    <span class="stt {{ $p['status'] === 'Completed' ? 'ok' : 'wip' }}">{{ $p['status'] }}</span>

                    <h3>{{ $p['title'] }}</h3>

                    <p class="d">{{ $p['desc'] }}</p>

                    @if (!empty($p['features']))
                        <ul>
                            @foreach ($p['features'] as $feature)
                                <li>{{ $feature }}</li>
                            @endforeach
                        </ul>
                    @endif

                    <div class="tg">
                        @foreach ($p['tags'] as $tag)
                            <span>{{ $tag }}</span>
                        @endforeach
                    </div>
                </div>

                <div class="vis rv" style="{{ 'background:' . $p['bg'] . ';--d:.1s' }}">
                    @include('partials.mock-' . $p['mock'])
                </div>

            </article>
        @endforeach

    </div>
</section>


{{-- ============================== PROCESS ============================== --}}
<section id="process" style="padding-top:20px">
    <div class="wrap">

        <h2 class="rv">How I work</h2>

        <div class="pr">
            @foreach ($process as $step)
                <div class="rv" style="{{ '--d:' . ($loop->index * 0.12) . 's' }}">
                    <b>{{ sprintf('%02d', $loop->iteration) }}</b>
                    <h4>{{ $step[0] }}</h4>
                    <p>{{ $step[1] }}</p>
                </div>
            @endforeach
        </div>

    </div>
</section>


{{-- ============================== CONTACT ============================== --}}
<section id="contact">

    <span class="blob b1"></span>
    <span class="blob b2"></span>
    <span class="blob b3"></span>

    <div class="wrap" style="position:relative">

        <div class="lbl rv" style="margin-bottom:20px">Contact</div>

        <h2 class="rv">Let’s build something <em>together.</em></h2>

        <p class="rv" style="max-width:480px;margin-top:26px;color:var(--muted);font-weight:300;font-size:18px">
            Looking for a junior web developer, an intern or someone for a small project?
            I’d be glad to hear from you.
        </p>

        <div class="cl rv">
            <a href="{{ $gmail }}" target="_blank" rel="noopener">
                <span class="lbl">Email</span>
                <span>{{ $profile['email'] }}</span>
                <i>↗</i>
            </a>

            <a href="{{ $profile['linkedin'] }}" target="_blank" rel="noopener">
                <span class="lbl">LinkedIn</span>
                <span>rameen-sarwar</span>
                <i>↗</i>
            </a>

            <div>
                <span class="lbl">Phone</span>
                <span>{{ $profile['phone'] }}</span>
            </div>

            <div>
                <span class="lbl">Location</span>
                <span>{{ $profile['location'] }}</span>
            </div>
        </div>

        <div class="cta rv" style="margin-top:30px">
            <a class="btn fill" href="{{ $gmail }}" target="_blank" rel="noopener">
                Write an email <i>→</i>
            </a>

            <button type="button" class="btn" id="copy" data-email="{{ $profile['email'] }}">
                Copy email
            </button>
        </div>

    </div>
</section>

@endsection