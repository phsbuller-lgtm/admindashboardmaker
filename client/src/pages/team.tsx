import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useEffect } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { useContentStore } from "@/store/contentStore";

export default function Team() {
  const { teamMembers, isLoading, fetchTeamMembers } = useContentStore();

  useEffect(() => {
    fetchTeamMembers();
  }, [fetchTeamMembers]);

  const leadersWithMessages = teamMembers.filter(m => m.message);
  const otherMembers = teamMembers.filter(m => !m.message);

  if (isLoading) {
    return (
      <div className="space-y-0">
        <section className="py-20 px-6 bg-muted/30">
          <div className="max-w-4xl mx-auto text-center">
            <Skeleton className="h-12 w-3/4 mx-auto mb-4" />
            <Skeleton className="h-6 w-2/3 mx-auto" />
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6" data-testid="text-page-title">Our Leadership Team</h1>
          <p className="text-xl text-muted-foreground">
            Meet the visionaries driving Dr Abdul PHS LLC's mission to transform Pakistan's mineral heritage into global wellness
          </p>
        </div>
      </section>

      {/* Leadership Messages */}
      {leadersWithMessages.length > 0 && (
        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto space-y-16">
            {leadersWithMessages.map((member) => (
              <Card key={member.id} className="overflow-hidden" data-testid={`card-leader-${member.id}`}>
                <CardContent className="p-0">
                  <div className="grid md:grid-cols-3 gap-0">
                    <div className="bg-muted/30 p-8 flex items-center justify-center">
                      <Avatar className="h-48 w-48">
                        <AvatarImage src={member.imageUrl || undefined} alt={member.name} />
                        <AvatarFallback className="text-3xl">{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                    </div>
                    <div className="md:col-span-2 p-8">
                      <h3 className="text-2xl font-semibold mb-2">{member.name}</h3>
                      <p className="text-primary font-medium mb-4">{member.role}</p>
                      <p className="text-muted-foreground mb-4">{member.bio}</p>
                      {member.message && (
                        <blockquote className="border-l-4 border-primary pl-4 italic text-muted-foreground">
                          "{member.message}"
                        </blockquote>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* Team Grid */}
      {otherMembers.length > 0 && (
        <section className="py-20 px-6 bg-muted/30">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-semibold text-center mb-12">Board of Directors</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {otherMembers.map((member) => (
                <Card key={member.id} data-testid={`card-member-${member.id}`}>
                  <CardContent className="p-6">
                    <div className="flex flex-col items-center text-center">
                      <Avatar className="h-24 w-24 mb-4">
                        <AvatarImage src={member.imageUrl || undefined} alt={member.name} />
                        <AvatarFallback className="text-xl">{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                      <p className="text-sm text-primary font-medium mb-3">{member.role}</p>
                      <p className="text-sm text-muted-foreground">{member.bio}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
