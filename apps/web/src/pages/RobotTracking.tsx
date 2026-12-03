import PageHeader from '@/components/PageHeader';
import SampleDataBanner from '@/components/SampleDataBanner';

export default function RobotTracking() {
  return (
    <div>
      <PageHeader title="Robot Tracking" subtitle="Bounding boxes, persistent IDs, trajectories and OCR" />
      <SampleDataBanner />
      <div className="card flex aspect-video items-center justify-center p-6 text-sm text-slate-500">
        No processed video segments yet. Once a match is processed, this view shows the video
        with bounding boxes, selectable tracking IDs, trajectories and OCR-read team numbers,
        plus a correction tool for uncertain identities.
      </div>
    </div>
  );
}
