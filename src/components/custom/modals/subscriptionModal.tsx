import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import Susbcriptions from "../subscriptions/susbcriptions";

const SubscriptionModal = () => {
  return (
    <div className="hidden sm:visible">
      <Dialog>
        <form>
          <DialogTrigger asChild>
            <Button>Upgrade Plan</Button>
          </DialogTrigger>
          <DialogContent className="">
            <DialogHeader>
              <DialogTitle>
                Upgrade your plan to unlock this featuree
              </DialogTitle>
            </DialogHeader>

            <Susbcriptions />

            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button type="submit">Save changes</Button>
            </DialogFooter>
          </DialogContent>
        </form>
      </Dialog>
    </div>
  );
};

export default SubscriptionModal;
