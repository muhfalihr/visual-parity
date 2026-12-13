export const LANGUAGES = {
  typescript: "TypeScript",
  python: "Python",
  go: "Go",
  ruby: "Ruby",
  php: "PHP",
} as const

export type Language = keyof typeof LANGUAGES

export interface CodeSample {
  file: string
  code: string
}

export interface SampleTopic {
  label: string
  samples: Record<Language, CodeSample>
}

const TS_CLIENT = `import { Solarport } from "@solarport/sdk"

const solarport = new Solarport({
  apiKey: process.env.SOLARPORT_SECRET_KEY,
})
`

const PY_CLIENT = `import os
from solarport import Solarport

solarport = Solarport(api_key=os.environ["SOLARPORT_SECRET_KEY"])
`

const RB_CLIENT = `require "solarport"

solarport = Solarport::Client.new(api_key: ENV["SOLARPORT_SECRET_KEY"])
`

const PHP_CLIENT = `<?php

require __DIR__ . '/vendor/autoload.php';

use Solarport\\Client;

$solarport = new Client(getenv('SOLARPORT_SECRET_KEY'));
`

const goMain = (imports: string, body: string) => `package main

import (
${imports}

    "solarport.dev/go/solarport"
)

func main() {
    ctx := context.Background()
    client := solarport.NewClient(os.Getenv("SOLARPORT_SECRET_KEY"))

${body}
}`

export const EXAMPLE_TOPICS: readonly SampleTopic[] = [
  {
    label: "Events",
    samples: {
      typescript: {
        file: "track-checkout.ts",
        code: `${TS_CLIENT}
await solarport.events.track({
  name: "checkout.completed",
  userId: "usr_48213",
  properties: { plan: "growth", seats: 12 },
})`,
      },
      python: {
        file: "track_checkout.py",
        code: `${PY_CLIENT}
solarport.events.track(
    name="checkout.completed",
    user_id="usr_48213",
    properties={"plan": "growth", "seats": 12},
)`,
      },
      go: {
        file: "track_checkout.go",
        code: goMain(
          `    "context"
    "log"
    "os"`,
          `    err := client.Events.Track(ctx, solarport.Event{
        Name:       "checkout.completed",
        UserID:     "usr_48213",
        Properties: map[string]any{"plan": "growth", "seats": 12},
    })
    if err != nil {
        log.Fatal(err)
    }`
        ),
      },
      ruby: {
        file: "track_checkout.rb",
        code: `${RB_CLIENT}
solarport.events.track(
  name: "checkout.completed",
  user_id: "usr_48213",
  properties: { plan: "growth", seats: 12 }
)`,
      },
      php: {
        file: "track_checkout.php",
        code: `${PHP_CLIENT}
$solarport->events->track([
    'name' => 'checkout.completed',
    'user_id' => 'usr_48213',
    'properties' => ['plan' => 'growth', 'seats' => 12],
]);`,
      },
    },
  },
  {
    label: "Metrics",
    samples: {
      typescript: {
        file: "weekly-actives.ts",
        code: `${TS_CLIENT}
const report = await solarport.metrics.query({
  metric: "active_users",
  interval: "week",
  range: "last_90_days",
})

for (const point of report.series) {
  console.info(point.start, point.value)
}`,
      },
      python: {
        file: "weekly_actives.py",
        code: `${PY_CLIENT}
report = solarport.metrics.query(
    metric="active_users",
    interval="week",
    range="last_90_days",
)

for point in report.series:
    print(point.start, point.value)`,
      },
      go: {
        file: "weekly_actives.go",
        code: goMain(
          `    "context"
    "fmt"
    "log"
    "os"`,
          `    report, err := client.Metrics.Query(ctx, solarport.MetricQuery{
        Metric:   "active_users",
        Interval: "week",
        Range:    "last_90_days",
    })
    if err != nil {
        log.Fatal(err)
    }

    for _, point := range report.Series {
        fmt.Println(point.Start, point.Value)
    }`
        ),
      },
      ruby: {
        file: "weekly_actives.rb",
        code: `${RB_CLIENT}
report = solarport.metrics.query(
  metric: "active_users",
  interval: "week",
  range: "last_90_days"
)

report.series.each do |point|
  puts "#{point.start} #{point.value}"
end`,
      },
      php: {
        file: "weekly_actives.php",
        code: `${PHP_CLIENT}
$report = $solarport->metrics->query([
    'metric' => 'active_users',
    'interval' => 'week',
    'range' => 'last_90_days',
]);

foreach ($report->series as $point) {
    echo $point->start, ' ', $point->value, PHP_EOL;
}`,
      },
    },
  },
  {
    label: "Webhooks",
    samples: {
      typescript: {
        file: "webhooks/route.ts",
        code: `import { verifySignature } from "@solarport/sdk/webhooks"

export async function POST(request: Request) {
  const event = verifySignature(await request.text(), {
    signature: request.headers.get("solarport-signature"),
    secret: process.env.SOLARPORT_WEBHOOK_SECRET,
  })

  return Response.json({ received: event.id })
}`,
      },
      python: {
        file: "webhook_route.py",
        code: `import os
from solarport.webhooks import verify_signature

def handle_webhook(request):
    event = verify_signature(
        request.body,
        signature=request.headers["Solarport-Signature"],
        secret=os.environ["SOLARPORT_WEBHOOK_SECRET"],
    )
    return {"received": event.id}`,
      },
      go: {
        file: "webhook_handler.go",
        code: `package main

import (
    "encoding/json"
    "io"
    "net/http"
    "os"

    "solarport.dev/go/solarport/webhooks"
)

func handleWebhook(w http.ResponseWriter, r *http.Request) {
    payload, err := io.ReadAll(r.Body)
    if err != nil {
        http.Error(w, "unreadable body", http.StatusBadRequest)
        return
    }

    event, err := webhooks.VerifySignature(
        payload,
        r.Header.Get("Solarport-Signature"),
        os.Getenv("SOLARPORT_WEBHOOK_SECRET"),
    )
    if err != nil {
        http.Error(w, "invalid signature", http.StatusBadRequest)
        return
    }

    json.NewEncoder(w).Encode(map[string]string{"received": event.ID})
}`,
      },
      ruby: {
        file: "webhook_route.rb",
        code: `require "json"
require "sinatra"
require "solarport"

post "/webhooks/solarport" do
  content_type :json

  event = Solarport::Webhook.verify_signature(
    request.body.read,
    signature: request.env["HTTP_SOLARPORT_SIGNATURE"],
    secret: ENV["SOLARPORT_WEBHOOK_SECRET"]
  )

  { received: event.id }.to_json
end`,
      },
      php: {
        file: "webhook_route.php",
        code: `<?php

require __DIR__ . '/vendor/autoload.php';

use Solarport\\Webhook;

$event = Webhook::verifySignature(
    file_get_contents('php://input'),
    $_SERVER['HTTP_SOLARPORT_SIGNATURE'],
    getenv('SOLARPORT_WEBHOOK_SECRET'),
);

header('Content-Type: application/json');
echo json_encode(['received' => $event->id]);`,
      },
    },
  },
]
